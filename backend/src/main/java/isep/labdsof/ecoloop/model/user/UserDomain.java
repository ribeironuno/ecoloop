package isep.labdsof.ecoloop.model.user;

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

    // Challenge part

    private String totalEcoXp;

    private String wonQuizzes;

    private EcoMonthProgressDomain monthProgress;

}
