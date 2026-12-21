import { useState } from 'react';

function Triage() {
    return (
        <div>
            <h1>All reports of weed sightings listed by priority</h1>
            <table>
                <tr>
                    <th>Case ID</th>
                    <th>Priority</th>
                    <th>Location</th>
                    <th>Action Status</th>
                </tr>
            </table>
            
        </div>
    )
}

export default Triage;