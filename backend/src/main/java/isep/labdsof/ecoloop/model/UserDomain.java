package isep.labdsof.ecoloop.model;

import isep.labdsof.ecoloop.dtos.TodayContributions;
import isep.labdsof.ecoloop.model.avatar.AvatarInfoDomain;
import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@Document("user_collection")
public class UserDomain {

    // Personal information

    @Id
    private String id;

    private String username;

    private String password;

    private String email;

    // Avatar part

    private AvatarInfoDomain avatarInfo;

    // Challenge part

    private int totalEcoXp;

    private int wonQuizzes;

    private TodayContributions todayContributions;

    private EcoMonthProgressDomain monthProgress;
}
