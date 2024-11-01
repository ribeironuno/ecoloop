package isep.labdsof.ecoloop.repositories;

import isep.labdsof.ecoloop.model.user.UserDomain;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends MongoRepository<UserDomain, String> {

    Optional<UserDomain> findByUsername(String username);

}
