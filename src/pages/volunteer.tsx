import { useState } from 'react';

function Volunteer() {
    return (
        <div>
            <h1>Become a volunteer</h1>
            <h2>And get verified volunteer hours for your CV, Duke of Edinburgh award, and more</h2>

            <button onClick={() => window.location.href = 'https://forms.gle/7k6g5v1x9Z8y4z3R9'}>Sign up to volunteer</button>
        </div>
    )
}

export default Volunteer;