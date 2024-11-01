package isep.labdsof.ecoloop.utils;

import org.springframework.data.util.Pair;

import java.text.DateFormat;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Date;

public class DateAndTimeUtils {

    public static Date convertIso8601ToDate(String string) throws ParseException {
        DateFormat df = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss.SSSZ");
        return df.parse(string);
    }

    public static Pair<Integer, Integer> getYearAndMonth() {
        Calendar calendar = Calendar.getInstance();
        Date currentDate = new Date();
        calendar.setTime(currentDate);

        int year = calendar.get(Calendar.YEAR);
        int month = calendar.get(Calendar.MONTH) + 1; // Because january is 0

        return Pair.of(year, month);
    }

}
