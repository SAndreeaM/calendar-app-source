import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp, Menu } from 'lucide-react';
import React, { useState } from 'react';

interface CalendarHeaderProps {
    displayMonth: string;
    displayYear: number;
    monthNames: string[];
    currentMonthIndex: number;
    onPrevMonth: () => void;
    onNextMonth: () => void;
    onCurrentMonth: () => void;
    onSelectMonth: (monthIndex: number) => void;
    onSelectYear: (year: number) => void;
    onThemeToggle?: () => void;
    theme?: 'light' | 'dark';
}

const CalendarHeader: React.FC<CalendarHeaderProps> = ({
    displayMonth,
    displayYear,
    monthNames,
    currentMonthIndex,
    onPrevMonth,
    onNextMonth,
    onCurrentMonth,
    onSelectMonth,
    onSelectYear,
    onThemeToggle,
    theme = 'light'
}) => {
    const [isMonthOpen, setIsMonthOpen] = useState(false);
    const [isYearOpen, setIsYearOpen] = useState(false);
    const years = Array.from({ length: 21 }, (_, i) => displayYear - 10 + i);

    const toggleMonth = () => {
        setIsMonthOpen((prev) => !prev);
        setIsYearOpen(false);
    };

    const toggleYear = () => {
        setIsYearOpen((prev) => !prev);
        setIsMonthOpen(false);
    };

    const handleSelectMonth = (monthIndex: number) => {
        onSelectMonth(monthIndex);
        setIsMonthOpen(false);
    };

    const handleSelectYear = (year: number) => {
        onSelectYear(year);
        setIsYearOpen(false);
    };

    return (
        <div className='CalendarHeader'>
            <div className='calendar-header-main'>
                <h2 className='calendar-header-date'>
                    <div className='header-display month-toggle'>
                        <button type='button' onClick={toggleMonth}>
                            {displayMonth}
                            {isMonthOpen ? <ChevronUp /> : <ChevronDown />}
                        </button>
                        <div className={`months-dropdown-container dropdown${isMonthOpen ? ' is-open' : ''}`}>
                            {monthNames.map((month, index) => (
                                <button
                                    key={month}
                                    type='button'
                                    className={index === currentMonthIndex ? 'active' : undefined}
                                    onClick={() => handleSelectMonth(index)}
                                >
                                    {month}
                                </button>
                            ))}
                        </div>
                    </div>
                    <span> </span>
                    <div className='header-display year-toggle'>
                        <button type='button' onClick={toggleYear}>
                            {displayYear}
                            {isYearOpen ? <ChevronUp /> : <ChevronDown />}
                        </button>
                        <div className={`years-dropdown-container dropdown${isYearOpen ? ' is-open' : ''}`}>
                            {years.map((year) => (
                                <button
                                    key={year}
                                    type='button'
                                    className={year === displayYear ? 'active' : undefined}
                                    onClick={() => handleSelectYear(year)}
                                >
                                    {year}
                                </button>
                            ))}
                        </div>
                    </div>
                </h2>
                <div className='calendar-header-actions-row menu-actions'>
                    <button className='menu-btn'>
                        <Menu />
                    </button>
                    <button className='theme-toggle-btn menu-btn' onClick={onThemeToggle}>{theme === 'light' ? '🌙' : '☀️'}</button>
                </div>
                <div className='calendar-header-actions-row nav-actions'>
                    <button onClick={onPrevMonth}>
                        <ChevronLeft />
                    </button>
                    <button onClick={onCurrentMonth}>Astăzi</button>
                    <button onClick={onNextMonth}>
                        <ChevronRight />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CalendarHeader;
