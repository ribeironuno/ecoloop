package isep.labdsof.ecoloop.services;

import isep.labdsof.ecoloop.exceptions.GameException;
import isep.labdsof.ecoloop.exceptions.NotFoundException;
import isep.labdsof.ecoloop.model.EcoMonthProgressDomain;
import isep.labdsof.ecoloop.model.Level;
import isep.labdsof.ecoloop.model.UserDomain;
import isep.labdsof.ecoloop.repositories.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class UserServiceTest {

    @InjectMocks
    private UserService userService;

    @Mock
    private UserRepository userRepository;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    void updateUsingItems_ShouldUpdateUsingAssets() throws NotFoundException {
        // Arrange
        String userId = "testUserId";
        UserDomain user = new UserDomain();
        user.setId(userId);
        user.setUsingAssets(Arrays.asList("asset1", "asset2"));

        when(userRepository.findById(userId)).thenReturn(Optional.of(user));

        // New assets to add
        List<String> newUsingAssets = Arrays.asList("asset3", "asset4");

        // Act
        userService.updateUsingItems(userId, newUsingAssets);

        // Assert
        assertEquals(newUsingAssets, user.getUsingAssets());
        verify(userRepository, times(1)).save(user);
    }

    @Test
    void updateUsingItems_ShouldThrowNotFoundException_WhenUserNotFound() {
        // Arrange
        String userId = "nonExistentUserId";
        when(userRepository.findById(userId)).thenReturn(Optional.empty());

        // Act & Assert
        NotFoundException exception = assertThrows(NotFoundException.class, () -> {
            userService.updateUsingItems(userId, Arrays.asList("asset3", "asset4"));
        });

        assertEquals("User not found", exception.getMessage());
        verify(userRepository, never()).save(any());
    }

    @Test
    void updateUsingItems_ShouldClearUsingAssets_WhenEmptyListProvided() throws NotFoundException {
        // Arrange
        String userId = "testUserId";
        UserDomain user = new UserDomain();
        user.setId(userId);
        user.setUsingAssets(Arrays.asList("asset1", "asset2")); // Existing assets

        when(userRepository.findById(userId)).thenReturn(Optional.of(user));

        // Act
        userService.updateUsingItems(userId, Arrays.asList());

        // Assert
        assertTrue(user.getUsingAssets().isEmpty(), "Using assets should be empty");
        verify(userRepository, times(1)).save(user);
    }

    @Test
    void updateUsingItems_ShouldAllowDuplicatesInUsingAssets() throws NotFoundException {
        // Arrange
        String userId = "testUserId";
        UserDomain user = new UserDomain();
        user.setId(userId);
        user.setUsingAssets(Arrays.asList("asset1")); // Existing assets

        when(userRepository.findById(userId)).thenReturn(Optional.of(user));

        // Duplicates in new assets
        List<String> newUsingAssets = Arrays.asList("asset2", "asset2", "asset3");

        // Act
        userService.updateUsingItems(userId, newUsingAssets);

        // Assert
        assertEquals(newUsingAssets, user.getUsingAssets());
        assertEquals(3, user.getUsingAssets().size(), "Using assets should allow duplicates");
        verify(userRepository, times(1)).save(user);
    }

    @Test
    void redeem_ShouldRedeem() throws NotFoundException {
        String userId = "testUserId";
        UserDomain user = new UserDomain();
        EcoMonthProgressDomain ecoMonthProgress = new EcoMonthProgressDomain();
        ecoMonthProgress.setLevels(getLevels());
        ecoMonthProgress.setMonthEcoXp(150);
        user.setMonthProgress(ecoMonthProgress);
        user.setId(userId);
        user.getMonthProgress().getLevels().get(0).setAchieved(true);

        when(userRepository.findById(userId)).thenReturn(Optional.of(user));

        userService.redeem(userId, 1);

        assertEquals(user.getMonthProgress().getLevels().get(0).getRedeemed(), true);
        verify(userRepository, times(1)).save(user);
    }

    @Test
    void redeem_ShouldResultInErrorForNotYetAchievedLevel() throws NotFoundException {
        String userId = "testUserId";
        UserDomain user = new UserDomain();
        EcoMonthProgressDomain ecoMonthProgress = new EcoMonthProgressDomain();
        ecoMonthProgress.setLevels(getLevels());
        ecoMonthProgress.setMonthEcoXp(140);
        user.setMonthProgress(ecoMonthProgress);
        user.setId(userId);

        when(userRepository.findById(userId)).thenReturn(Optional.of(user));
        assertThrows(GameException.class, () -> userService.redeem(userId, 1));
    }

    private List<Level> getLevels() {
        Level levelOne = new Level();
        levelOne.setAchieved(false);
        levelOne.setLevelNo(1);
        levelOne.setTargetEcoXp(150);
        levelOne.setRewardId("1");
        levelOne.setRedeemed(false);

        Level leveTwo = new Level();
        leveTwo.setAchieved(false);
        leveTwo.setLevelNo(2);
        leveTwo.setTargetEcoXp(300);
        leveTwo.setRewardId("2");
        leveTwo.setRedeemed(false);

        Level levelThree = new Level();
        levelThree.setAchieved(false);
        levelThree.setLevelNo(3);
        levelThree.setTargetEcoXp(600);
        levelThree.setRewardId("3");
        levelThree.setRedeemed(false);

        List<Level> levels = new ArrayList<>();
        levels.add(levelOne);
        levels.add(leveTwo);
        levels.add(levelThree);
        return levels;
    }

}