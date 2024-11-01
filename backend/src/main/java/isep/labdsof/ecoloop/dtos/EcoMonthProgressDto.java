package isep.labdsof.ecoloop.dtos;

import isep.labdsof.ecoloop.model.user.EcoMonthProgressDomain;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class EcoMonthProgressDto {

    public EcoMonthProgressDto(EcoMonthProgressDomain ecoMonthProgressDomain) {
        this.year = ecoMonthProgressDomain.getYear();
        this.month = ecoMonthProgressDomain.getMonth();
        this.monthEcoXp = ecoMonthProgressDomain.getMonthEcoXp();
    }

    private int year;

    private int month;

    private int monthEcoXp;

}
