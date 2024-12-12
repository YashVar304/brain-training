import { useNavigate, useSearchParams } from "react-router-dom"
import { getHistoryGamesResults, getHistoryTrainingResults } from '../utils/getLatestUserScores';
import axios from 'axios';
import { CognifitSdk } from '@cognifit/launcher-js-sdk';
import { CognifitSdkConfig } from '@cognifit/launcher-js-sdk/lib/lib/cognifit.sdk.config';
import { useEffect, useState } from "react";
  const url = `${import.meta.env.VITE_BASE_URL}/api/auth/authenticate`;
    console.log(url);
export const ActivityView = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const type = searchParams.get('type');
    const key = searchParams.get('key');
    console.log(type, key);
    const [token, setToken] = useState('');
    async function getAccessToken() {
        try {
            const response = await axios.get(url);
            if (response.status === 200) {
                const { token:{access_token} } = response.data;
                setToken(access_token);
            }
        }
        catch (err) {
            throw new Error('Could not get you authenticated');
        }
    }
    async function initializeActivity() {
        if (!token) return;
        try {
            const cognifitSdkConfig = new CognifitSdkConfig(
                "container",
                import.meta.env.VITE_CLIENT_ID,
                token,
                {
                    sandbox: false,
                    appType: 'web',                 // 'web' or 'app'.
                    theme: 'light',                 // 'light' or 'dark'.
                    showResults: false,
                    customCss: '',                  // Url to custom css file.
                    screensNotToShow: [],           // List of screens not to show after the session.
                    preferredMobileOrientation: '', // '' (empty), 'landscape' or 'portrait'. This applies only on mobile browsers or embedded webviews
                    isFullscreenEnabled: true,      // Default true. If false the App will consider that the browser doesn't support fullscreen mode.
                    scale:100,                     // Default 800. Maximum value used to display values.
                    listenEvents: true              // Default false. If true, events will be triggered during session life.
                }
            );
            const cognifitSdk = new CognifitSdk();
           await cognifitSdk.init(cognifitSdkConfig);
            if (token) {
                cognifitSdk.start(
                    type,
                    key
                ).subscribe({
                    next: (cognifitSdkResponse) => {
                        if (cognifitSdkResponse.isSessionCompleted()) {
                            cognifitSdkResponse.typeValue;
                            cognifitSdkResponse.keyValue;
                            getHistoryGamesResults();
                            getHistoryTrainingResults();
                            navigate('/activity/session/results')
                        }
                        if (cognifitSdkResponse.isSessionAborted()) {
                            console.log('session aborted');
                            navigate('/cognitive-training');
      
                        }
                        if (cognifitSdkResponse.isErrorLogin()) {
                            navigate('/cognitive-training');
                        }
                        if (cognifitSdkResponse.isEvent()) {
                            const eventPayloadValues = cognifitSdkResponse.eventPayload.getValues();
                            console.log(eventPayloadValues);
                        }
                    },
                    complete: () => {
		
                    },
                    error: (reason) => {
		             
                    }
                });
            }
        }
        catch (err) {
            throw new Error('Could not start the activity');
        }
    }
    useEffect(() => {
            getAccessToken();
    }, [])

    initializeActivity();
    return (
        <>
        
        <div id="container" className="w-screen h-screen">
                
        </div>
        
        
        </>
    )
}