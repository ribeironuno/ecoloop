package isep.labdsof.ecoloop.dtos;

import isep.labdsof.ecoloop.model.UserDomain;
import isep.labdsof.ecoloop.model.avatar.AvatarInfoDomain;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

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
        this.avatarInfoDto = new AvatarInfoDto(user.getAvatarInfo());
    }

    // Personal information

    private String id;

    private String username;

    private String email;

    // Challenge part

    private int totalEcoXp;

    private int wonQuizzes;

    private EcoMonthProgressDto ecoMonthProgressDto;

    // Avatar part

    private AvatarInfoDto avatarInfoDto;

}
