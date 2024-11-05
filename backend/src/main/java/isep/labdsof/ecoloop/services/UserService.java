package isep.labdsof.ecoloop.services;

import isep.labdsof.ecoloop.dtos.*;
import isep.labdsof.ecoloop.exceptions.NotFoundException;
import isep.labdsof.ecoloop.exceptions.UnauthorizedException;
import isep.labdsof.ecoloop.model.quiz.QuizTokenUsed;
import isep.labdsof.ecoloop.model.user.EcoMonthProgressDomain;
import isep.labdsof.ecoloop.model.user.UserDomain;
import isep.labdsof.ecoloop.repositories.QuizTokenUsedRepository;
import isep.labdsof.ecoloop.repositories.UserRepository;
import isep.labdsof.ecoloop.utils.DateAndTimeUtils;
import isep.labdsof.ecoloop.utils.QRCodeUtils;
import isep.labdsof.ecoloop.utils.RecycleAndQuizCodeUtils;
import org.springframework.data.util.Pair;
import org.springframework.stereotype.Service;

import java.util.Calendar;
import java.util.Date;

@Service
public class UserService {

    private final UserRepository userRepository;

    private final QuizTokenUsedRepository quizTokenUsedRepository;

    private final QuizService quizService;

    public static int RECYCLING_XP = 10;

    public static double CORRECT_QUIZ_COEF_XP = 1.2;

    public UserService(UserRepository userRepository, QuizTokenUsedRepository quizTokenUsedRepository, QuizService quizService) {
        this.userRepository = userRepository;
        this.quizTokenUsedRepository = quizTokenUsedRepository;
        this.quizService = quizService;
    }

    public UserDto getUserInfo(String userId) throws NotFoundException {
        UserDomain userDomain = this.userRepository.findById(userId)
                .orElseThrow(() -> new NotFoundException("User not found"));

        return new UserDto(userDomain);
    }

    public RecycleResponse recycle(String userId, String qrCodeString) throws NotFoundException {
        UserDomain userDomain = this.userRepository.findById(userId)
                .orElseThrow(() -> new NotFoundException("User not found"));

        // Validates the QR code info
        QRCodeInfo qrCodeRequest = QRCodeUtils.convertQRString(qrCodeString);
        QRCodeUtils.validateQrCodeRequest(qrCodeRequest);

        // Increase the XP
        Pair<Integer, Integer> actualYearAndMonth = DateAndTimeUtils.getYearAndMonth();
        int year = actualYearAndMonth.getFirst();
        int month = actualYearAndMonth.getSecond();

        EcoMonthProgressDomain ecoMonthProgressDomain = userDomain.getMonthProgress();
        if (userDomain.getMonthProgress() == null) {
            ecoMonthProgressDomain = new EcoMonthProgressDomain();
            ecoMonthProgressDomain.setYear(year);
            ecoMonthProgressDomain.setMonth(month);
            ecoMonthProgressDomain.setMonthEcoXp(0);
        } else if (ecoMonthProgressDomain.getYear() != year || ecoMonthProgressDomain.getMonth() != month) {
            ecoMonthProgressDomain.setMonthEcoXp(0);
        }

        // todo: obtain dynamically the points to be rewarded

        ecoMonthProgressDomain.setMonthEcoXp(ecoMonthProgressDomain.getMonthEcoXp() + RECYCLING_XP);
        userDomain.setTotalEcoXp(userDomain.getTotalEcoXp() + RECYCLING_XP);

        this.userRepository.save(userDomain);

        // Generates and return the recycle activity token so user can respond to the quiz
        Calendar calendar = Calendar.getInstance();
        calendar.add(Calendar.MINUTE, 5);

        String token = RecycleAndQuizCodeUtils.generateRecyclingToken(userId, calendar.getTime().getTime());
        return RecycleResponse.builder()
                .updatedUser(new UserDto(userDomain))
                .xpEarned(RECYCLING_XP)
                .token(token)
                .expireAt(calendar.getTime().getTime())
                .build();
    }

    public QuizResultResponse respondQuiz(
            String userId,
            String token,
            String questionId,
            int answer
    ) throws NotFoundException, UnauthorizedException {
        UserDomain userDomain = this.userRepository.findById(userId)
                .orElseThrow(() -> new NotFoundException("User not found"));

        // Validates the token info
        QuizToken quizToken = RecycleAndQuizCodeUtils.convertTokenString(token);
        if (!quizToken.getUserId().equals(userDomain.getId())) {
            throw new UnauthorizedException("The token doesn't belong to the user");
        }
        RecycleAndQuizCodeUtils.validateQuizToken(quizToken);
        if (quizTokenUsedRepository.findById(quizToken.getId()).isPresent()) {
            throw new IllegalArgumentException("The token is already used");
        }

        boolean isCorrect = quizService.isAnswerCorrect(questionId, answer);
        int plusXp = 0;
        if (isCorrect) {
            plusXp = (int) (RECYCLING_XP * CORRECT_QUIZ_COEF_XP - RECYCLING_XP);
            EcoMonthProgressDomain ecoMonthProgressDomain = userDomain.getMonthProgress();
            ecoMonthProgressDomain.setMonthEcoXp(ecoMonthProgressDomain.getMonthEcoXp() + plusXp);
            userDomain.setTotalEcoXp(userDomain.getTotalEcoXp() + plusXp);
            userDomain.setWonQuizzes(userDomain.getWonQuizzes() + 1);
            this.userRepository.save(userDomain);
        }

        // Saves the token to prevent repetition
        QuizTokenUsed quizTokenUsed = new QuizTokenUsed();
        quizTokenUsed.setId(quizToken.getId());
        quizTokenUsed.setToken(quizToken);
        quizTokenUsed.setUsedAt(new Date());
        quizTokenUsed.setDeleteAt(quizToken.getExpiresAt());
        quizTokenUsedRepository.save(quizTokenUsed);

        return QuizResultResponse.builder()
                .user(new UserDto(userDomain))
                .xpEarned(plusXp)
                .wasCorrect(isCorrect)
                .build();
    }
}
