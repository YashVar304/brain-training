import { useNavigate, useSearchParams } from "react-router-dom"
import axios from 'axios';
import { CognifitSdk } from '@cognifit/launcher-js-sdk';
import { CognifitSdkConfig } from '@cognifit/launcher-js-sdk/lib/lib/cognifit.sdk.config';
import { useEffect, useState } from "react";
import { useAppDispatch } from '../store/hooks';
import { setAssessed } from '../store/slices/userSlice';
import { fetchAssessmentScores, fetchTrainingData } from '../store/slices/trainingSlice';
  const url = `${import.meta.env.VITE_BASE_URL}/api/auth/authenticate`;
export const ActivityView = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const type = searchParams.get('type');
    const key = searchParams.get('key');
    console.log(type, key);
    const [token, setToken] = useState('');
    const dispatch = useAppDispatch();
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
                    showResults: true,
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
                    next: async (cognifitSdkResponse) => {
                        if (cognifitSdkResponse.isSessionCompleted()) {
                            await handleSessionComplete();
                        }
                        if (cognifitSdkResponse.isSessionAborted()) {
                            
                            navigate('/cognitive-training');
      
                        }
                        if (cognifitSdkResponse.isErrorLogin()) {
                            navigate('/cognitive-training');
                        }
                        if (cognifitSdkResponse.isEvent()) {
                            const eventPayloadValues = cognifitSdkResponse.eventPayload.getValues();
                           
                        }
                    },
                    complete: () => {
                    
                    },
                    error: (reason) => {
                        console.error('Session error:', reason);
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

    const handleSessionComplete = async () => {
        try {
            
            await dispatch(setAssessed(true));
            // Fetch both assessment scores and training data
            await Promise.all([
                dispatch(fetchAssessmentScores()),
                dispatch(fetchTrainingData())
            ]);
            navigate('/activity/session/results');
        } catch (error) {
            console.error('Error updating assessment status:', error);
        }
    };

    initializeActivity();
    return (
        <>
        
        <div id="container" className="w-screen h-screen">
                
        </div>
        
        
        </>
    )
}