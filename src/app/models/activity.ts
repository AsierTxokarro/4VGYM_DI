import { ActivityTypes } from "./activity-type";
import { Monitor } from "./monitor";

export interface Activity {
    id: number;
    "activity_type": ActivityTypes;
    "monitors": Monitor[];
    "date_start": String;
    "date_end": String;
}
