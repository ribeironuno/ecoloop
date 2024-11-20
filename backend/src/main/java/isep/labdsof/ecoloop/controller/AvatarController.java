package isep.labdsof.ecoloop.controller;

import io.swagger.v3.oas.annotations.tags.Tag;
import isep.labdsof.ecoloop.dtos.IdsRequest;
import isep.labdsof.ecoloop.model.avatar.AssetItem;
import isep.labdsof.ecoloop.services.AvatarService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Tag(name = "Avatar Controller", description = "Endpoint for handling the logic related to the avatar")
@RestController
    @RequestMapping(path = "/avatar")
public class AvatarController {

    private final AvatarService avatarService;

    public AvatarController(AvatarService avatarService) {
        this.avatarService = avatarService;
    }

    @PostMapping("/getByList")
    public List<AssetItem> createUser(@RequestBody IdsRequest idList) {
        return avatarService.getAssetsList(idList.getIds());
    }

}
