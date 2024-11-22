package isep.labdsof.ecoloop.service;

import isep.labdsof.ecoloop.exceptions.NotFoundException;
import isep.labdsof.ecoloop.model.UserDomain;
import isep.labdsof.ecoloop.repositories.UserRepository;
import isep.labdsof.ecoloop.services.UserService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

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

}