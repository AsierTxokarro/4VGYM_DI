import { ActivtyTypes } from "./activty-types";
import { Monitors } from "./monitors";

export interface Activities {
    id: number;
    "activity-type": ActivtyTypes;
    "monitors": Monitors[];
    "date_start": Date;
    "date_end": Date;
}
