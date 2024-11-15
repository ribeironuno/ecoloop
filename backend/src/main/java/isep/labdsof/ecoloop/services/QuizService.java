package isep.labdsof.ecoloop.services;

import isep.labdsof.ecoloop.dtos.QuizDto;
import isep.labdsof.ecoloop.exceptions.InternalServerException;
import isep.labdsof.ecoloop.exceptions.NotFoundException;
import isep.labdsof.ecoloop.model.quiz.QuizDomain;
import isep.labdsof.ecoloop.repositories.QuizRepository;
import org.springframework.stereotype.Service;

@Service
public class QuizService {

    private final QuizRepository quizRepository;

    public QuizService(QuizRepository quizRepository) {
        this.quizRepository = quizRepository;
    }

    public QuizDto getRandomQuiz() throws InternalServerException {
        QuizDomain quizDomain = this.quizRepository.findOneRandom()
                .orElseThrow(() -> new InternalServerException("There is no quiz to present"));

        return new QuizDto(quizDomain);
    }

    public boolean isAnswerCorrect(String questionId, int answer) throws NotFoundException {
        QuizDomain quizDomain = this.quizRepository.findById(questionId)
                .orElseThrow(() -> new NotFoundException("Question not found"));

        return quizDomain.getCorrectAnswer() == answer;
    }
}
