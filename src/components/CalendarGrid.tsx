import React, { useEffect, useRef } from 'react';
import { type Holiday, type Team } from '../types';
import { Bed, Moon, Sun } from 'lucide-react';

interface CalendarGridProps {
    currentDate: Date;
    teams: Team[];
    holidays: Holiday[];
    scrollToTodayToken: number;
}

const CalendarGrid: React.FC<CalendarGridProps> = ({
    currentDate,
    teams,
    holidays,
    scrollToTodayToken,
}) => {
    const currentDayRef = useRef<HTMLDivElement | null>(null);
    const WEEKDAY_NAMES = [
        'Luni',
        'Marți',
        'Miercuri',
        'Joi',
        'Vineri',
        'Sâmbătă',
        'Duminică'
    ];

    const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();

    const rawDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();
    const firstDayIndex = rawDay === 0 ? 6 : rawDay - 1;

    const getShiftType = (day: number, anchorDate: Date) => {
        const targetDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);

        const diffTime = targetDate.getTime() - anchorDate.getTime();
        const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

        const cycleIndex = ((diffDays % 9) + 9) % 9;

        if (cycleIndex < 3) return 'DAY';
        if (cycleIndex < 6) return 'NIGHT';
        return 'FREE';
    };

    const getHolidayForDate = (day: number): Holiday | undefined => {
        const year = currentDate.getFullYear();
        const month = String(currentDate.getMonth() + 1).padStart(2, '0');
        const dayStr = String(day).padStart(2, '0');
        const dateString = `${year}-${month}-${dayStr}`;

        return holidays.find((holiday) => holiday.startDate === dateString);
    };

    const getWeekdayLabel = (date: Date) => {
        const dayIndex = (date.getDay() + 6) % 7;
        return WEEKDAY_NAMES[dayIndex];
    };

    const isWeekendDay = (day: number) => {
        const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
        const weekDay = date.getDay();
        return weekDay === 0 || weekDay === 6;
    };

    const generateCalendarGrid = () => {
        const cells = [];

        // Fill previous month days
        const prevMonthLastDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 0).getDate();
        for (let i = firstDayIndex - 1; i >= 0; i--) {
            const day = prevMonthLastDay - i;
            const cellDate = new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, day);
            cells.push(
                <div key={`prev-${day}`} className='calendar-cell prev-month'>
                    <div className='calendar-day'>
                        <span className='weekday-label'>{getWeekdayLabel(cellDate)}</span>
                        <span className='day-number notranslate' translate='no' lang='ro'>{day}</span>
                    </div>
                </div>
            );
        }

        // Fill current month days
        for (let day = 1; day <= daysInMonth; day++) {
            const cellDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
            const holiday = getHolidayForDate(day);
            const isToday =
                day === new Date().getDate() &&
                currentDate.getMonth() === new Date().getMonth() &&
                currentDate.getFullYear() === new Date().getFullYear();
            const isWeekend = isWeekendDay(day);

            cells.push(
                <div
                    key={`day-${day}`}
                    className={`calendar-cell ${isWeekend ? 'weekend-day' : ''} ${holiday ? 'holiday-day' : ''}`}
                    ref={isToday ? currentDayRef : null}
                >
                    <div className='calendar-day'>
                        <span className='weekday-label'>{getWeekdayLabel(cellDate)}</span>
                        <span
                            className={`day-number notranslate ${isToday ? 'current-day' : ''}`}
                            translate='no'
                            lang='ro'
                        >
                            {day}
                        </span>
                        {holiday && (
                            <span className='holiday-label'>
                                {holiday.name[0].text}
                            </span>
                        )}
                    </div>
                    <div className='teams-container'>
                        {teams.map((team) => {
                            const shift = getShiftType(day, team.anchorDate);

                            return (
                                <div
                                    key={team.id}
                                    className={`team ${shift}`}
                                    style={{ '--team-color': team.colour } as React.CSSProperties}
                                >
                                    <span className={`team-color ${shift}`}>
                                        {shift === 'DAY' ? <Sun /> : shift === 'NIGHT' ? <Moon /> : <Bed />}
                                    </span>
                                    <span className='team-name'>{team.name}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            );
        }

        const totalFilled = cells.length;
        const remainingCells = totalFilled <= 35 ? 35 - totalFilled : 42 - totalFilled;

        // Fill next month days
        for (let day = 1; day <= remainingCells; day++) {
            const cellDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, day);
            cells.push(
                <div key={`next-${day}`} className='calendar-cell next-month'>
                    <div className='calendar-day'>
                        <span className='weekday-label'>{getWeekdayLabel(cellDate)}</span>
                        <span className='day-number notranslate' translate='no' lang='ro'>{day}</span>
                    </div>
                </div>
            );
        }

        return cells;
    };

    // Scroll to current day when "Astăzi" is clicked
    useEffect(() => {
        if (scrollToTodayToken === 0) {
            return;
        }

        const today = new Date();
        const isCurrentMonth =
            currentDate.getMonth() === today.getMonth() &&
            currentDate.getFullYear() === today.getFullYear();

        if (isCurrentMonth && currentDayRef.current) {
            currentDayRef.current.scrollIntoView({
                behavior: 'smooth',
                block: 'center',
            });
        }
    }, [currentDate, scrollToTodayToken]);

    return (
        <div className='CalendarGrid'>
            <div className='calendar-cell header'>Luni</div>
            <div className='calendar-cell header'>Marți</div>
            <div className='calendar-cell header'>Miercuri</div>
            <div className='calendar-cell header'>Joi</div>
            <div className='calendar-cell header'>Vineri</div>
            <div className='calendar-cell header'>Sâmbătă</div>
            <div className='calendar-cell header'>Duminică</div>
            {generateCalendarGrid()}
        </div>
    );
};

export default CalendarGrid;
