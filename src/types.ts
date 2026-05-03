export interface Holiday {
    startDate: string;
    name: [{
        text: string;
    }];
}

export interface Team {
    id: string;
    name: string;
    colour: string;
    anchorDate: Date;
}
