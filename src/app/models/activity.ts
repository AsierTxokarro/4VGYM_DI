import { ActivityTypes } from "./activity-type";
import { Monitor } from "./monitor";

export interface Activity {
    id: number;
    "activity-type": ActivityTypes;
    "monitors": Monitor[];
    "date_start": Date;
    "date_end": Date;
}
