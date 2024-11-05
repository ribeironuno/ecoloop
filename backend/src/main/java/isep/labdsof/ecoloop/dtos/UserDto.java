package isep.labdsof.ecoloop.dtos;

import isep.labdsof.ecoloop.model.user.UserDomain;
import lombok.Data;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.springframework.data.mongodb.core.mapping.Document;

@Getter
@Setter
@NoArgsConstructor
public class UserDto {

    public UserDto(UserDomain user) {
        this.id = user.getId();
        this.username = user.getUsername();
        this.email = user.getEmail();

        this.totalEcoXp = user.getTotalEcoXp();
        this.wonQuizzes = user.getWonQuizzes();
        this.ecoMonthProgressDto = new EcoMonthProgressDto(user.getMonthProgress());
    }

    // Personal information

    private String id;

    private String username;

    private String email;

    // Challenge part

    private String totalEcoXp;

    private String wonQuizzes;

    private EcoMonthProgressDto ecoMonthProgressDto;

}
