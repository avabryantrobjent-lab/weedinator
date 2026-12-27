import { useState } from 'react';

function RequestWeedRemoval() {
    return (
        <div>
            <h1>Request Weed Removal</h1>
            <h2>Please note that you can only request weed removal on private land if you either own the land or have permission from the owner.</h2>

            <button onClick={() => window.location.href = 'https://forms.gle/7k6g5v1x9Z8y4z3R9'}>Sign up to volunteer</button>
        </div>
    )
}

export default RequestWeedRemoval;