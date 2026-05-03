/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState, useEffect } from 'react'
import './App.css'

import { collection, getDocs } from "firebase/firestore"; 
import { db } from './firebase'; 

import CalendarHeader from './components/CalendarHeader';
import CalendarGrid from './components/CalendarGrid';
import { type Holiday, type Team } from './types';

function App() {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [scrollToTodayToken, setScrollToTodayToken] = useState(0);

    const [teams, setTeams] = useState<Team[]>([]);
    const [holidays, setHolidays] = useState<Holiday[]>([]);

    const [theme, setTheme] = useState<'light' | 'dark'>(() => {
        const saved = localStorage.getItem('theme') as 'light' | 'dark' | null;
        if (saved) return saved;
        
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    });

    const MONTH_NAMES = [
    "Ianuarie", "Februarie", "Martie", "Aprilie", "Mai", "Iunie", "Iulie", "August", "Septembrie", "Octombrie", "Noiembrie", "Decembrie"
    ];
    const displayMonth = MONTH_NAMES[currentDate.getMonth()];
    const displayYear = currentDate.getFullYear();
    const currentMonthIndex = currentDate.getMonth();

    // Save preferences to localStorage
    useEffect(() => {
        localStorage.setItem('theme', theme);
    }, [theme]);

    // Get Team data from API
    useEffect(() => {
        const fetchTeams = async () => {
            try {
                const querySnapshot = await getDocs(collection(db, "teams"));
                const teamsData: Team[] = querySnapshot.docs.map(doc => {
                    const data = doc.data();
                    return {
                        id: doc.id,
                        name: data.name,
                        colour: data.colour,
                        anchorDate: data.anchorDate.toDate() 
                    };
                });
                setTeams(teamsData);
            } catch (error) {
                console.error("Error fetching teams: ", error);
            }
        };

        fetchTeams();
    }, []);

    // Get Holidays from API
    useEffect(() => {
        const fetchHolidays = async () => {
            const year = currentDate.getFullYear();
            const url = `https://openholidaysapi.org/PublicHolidays?countryIsoCode=RO&languageIsoCode=RO&validFrom=${year}-01-01&validTo=${year}-12-31`;
            try {
                const response = await fetch(url);
                const data = await response.json();
                setHolidays(data);
            } catch(error) {
                console.error('Error fetching holidays:', error);
            }
        };

        fetchHolidays();
    }, [currentDate.getFullYear()]);

    // Handlers for month navigation
    const handlePrevMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    };

    const handleNextMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    };

    const handleCurrentMonth = () => {
        setCurrentDate(new Date());
        setScrollToTodayToken((token) => token + 1); // Trigger scroll in CalendarGrid
    };

    const handleSelectMonth = (monthIndex: number) => {
        setCurrentDate(new Date(currentDate.getFullYear(), monthIndex, 1));
    };

    const handleSelectYear = (year: number) => {
        setCurrentDate(new Date(year, currentDate.getMonth(), 1));
    };

    // Handler for theme toggle
    const handleThemeToggle = () => {
        setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
    };
    
    return (
        <div className='App notranslate' translate='no' lang='ro' data-theme={theme}>
            <CalendarHeader
                displayMonth={displayMonth}
                displayYear={displayYear}
                monthNames={MONTH_NAMES}
                currentMonthIndex={currentMonthIndex}
                onPrevMonth={handlePrevMonth}
                onNextMonth={handleNextMonth}
                onCurrentMonth={handleCurrentMonth}
                onSelectMonth={handleSelectMonth}
                onSelectYear={handleSelectYear}
                onThemeToggle={handleThemeToggle}
                theme={theme}
            />
            <CalendarGrid
                currentDate={currentDate}
                teams={teams}
                holidays={holidays}
                scrollToTodayToken={scrollToTodayToken}
            />
            {/* <footer>
                TuraMea © {new Date().getFullYear()}. Un proiect <a href="https://blackcatjoystickstudios.carrd.co/" target="_blank" rel="noopener noreferrer">BlackCatJoystick Studios</a> dezvoltat de Săndulache Andreea Maria.
            </footer> */}
        </div>
    )
}

export default App