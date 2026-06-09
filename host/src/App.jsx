import React, { Suspense } from 'react';

// Remote பட்டனை லேசியாக (Lazy Load) இம்போர்ட் செய்கிறோம்
const RemoteButton = React.lazy(() => import('remoteApp/Button'));
const RemoteCancelButton = React.lazy(() => import('remoteApp/CancelButton'));

const App = () => {
    return (
        <div style={{ fontFamily: 'Arial, sans-serif', padding: '20px' }}>
            <h1>இது Host (Main) அப்ளிகேஷன் பக்கம்</h1>
            <p>கீழே உள்ள பட்டன் வேறொரு அப்ளிகேஷனில் இருந்து வருகிறது:</p>

            <Suspense fallback={<div>லோட் ஆகிறது...</div>}>
                {/* பழைய பச்சை பட்டன் */}
                <RemoteButton />

                {/* புதிய சிவப்பு பட்டன் */}
                <RemoteCancelButton />
            </Suspense>
        </div>
    );
};

export default App;