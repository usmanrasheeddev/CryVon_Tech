"use client";
import { useEffect, useRef } from "react";
import { getBackendUrl } from "../lib/getBackendUrl";

const backendUrl = getBackendUrl();
const TRACK_URL = `${backendUrl}/track/user-entry`;
const STORAGE_KEY = "userEntryLogged";
const SESSION_ID_KEY = "sessionId";
const VISITOR_ID_KEY = "visitorId";
const MAX_RETRIES = 3;
const RETRY_BASE_MS = 500;
const SESSION_TIMEOUT = 30 * 60 * 1000; // 30 minutes

// Enhanced ID generation with fallbacks
function generateUniqueId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  
  // More robust fallback with timestamp + randomness
  const timestamp = Date.now().toString(36);
  const randomStr = Math.random().toString(36).slice(2, 15);
  const performanceMark = typeof performance !== "undefined" 
    ? performance.now().toString(36).replace('.', '')
    : Math.random().toString(36).slice(2, 8);
  
  return `${timestamp}-${randomStr}-${performanceMark}`.slice(0, 36);
}

// Visitor fingerprinting (non-PII)
function generateVisitorFingerprint() {
  const components = [];
  
  if (typeof navigator !== "undefined") {
    components.push(
      navigator.userAgent?.length || '0',
      navigator.language || 'unknown',
      navigator.hardwareConcurrency || 'unknown',
      screen.width + 'x' + screen.height,
      screen.colorDepth + 'bit'
    );
  }
  
  const fingerprint = components.join('|');
  // Simple hash
  let hash = 0;
  for (let i = 0; i < fingerprint.length; i++) {
    const char = fingerprint.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash).toString(36);
}

function getVisitorId() {
  if (typeof window === "undefined") return generateUniqueId();
  
  try {
    let visitorId = localStorage.getItem(VISITOR_ID_KEY);
    if (!visitorId) {
      visitorId = generateVisitorFingerprint();
      localStorage.setItem(VISITOR_ID_KEY, visitorId);
    }
    return visitorId;
  } catch {
    return generateUniqueId();
  }
}

// Enhanced fetch with better error handling
async function robustFetch(url, payload) {
  // Beacon API for best performance and reliability
  if (typeof navigator !== "undefined" && navigator.sendBeacon) {
    try {
      const blob = new Blob([JSON.stringify(payload)], { 
        type: "application/json" 
      });
      return navigator.sendBeacon(url, blob);
    } catch {
      // Fall through to fetch
    }
  }

  // Fetch with keepalive and timeout
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);
    
    const response = await fetch(url, {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        "X-Tracking-Version": "2.0"
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
      keepalive: true,
      mode: "cors",
      credentials: "omit"
    });
    
    clearTimeout(timeoutId);
    return response.ok;
  } catch {
    return false;
  }
}

// Enhanced payload with more context
function buildTrackingPayload(sessionId) {
  const url = new URL(window.location.href);
  const params = Object.fromEntries(url.searchParams.entries());
  
  const payload = {
    // Core identifiers
    sessionId,
    visitorId: getVisitorId(),
    timestamp: new Date().toISOString(),
    
    // URL information
    path: window.location.pathname,
    href: window.location.href,
    hostname: window.location.hostname,
    query: Object.keys(params).length > 0 ? params : undefined,
    
    // Browser context
    userAgent: navigator.userAgent,
    language: navigator.language,
    platform: navigator.platform,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    
    // Screen info
    screenResolution: `${screen.width}x${screen.height}`,
    colorDepth: screen.colorDepth,
    
  // Performance metrics (if available)
  connection: navigator.connection && navigator.connection.effectiveType ? navigator.connection.effectiveType : 'unknown',
    
    // Page context
    referrer: document.referrer || '',
    pageTitle: document.title,
    
    // Metadata
    version: "2.0",
    source: "react-tracker"
  };

  // Remove undefined values
  Object.keys(payload).forEach(key => {
    if (payload[key] === undefined) {
      delete payload[key];
    }
  });

  return payload;
}

// Session management
function shouldCreateNewSession() {
  if (typeof window === "undefined") return true;
  
  const lastActivity = sessionStorage.getItem('lastActivity');
  const currentTime = Date.now();
  
  if (!lastActivity) return true;
  
  // Check if session expired
  return (currentTime - parseInt(lastActivity)) > SESSION_TIMEOUT;
}

function updateSessionActivity() {
  if (typeof window !== "undefined") {
    sessionStorage.setItem('lastActivity', Date.now().toString());
  }
}

export default function EnhancedUserTracker() {
  const initializedRef = useRef(false);

  useEffect(() => {
    // Prevent double execution in Strict Mode
    if (initializedRef.current || typeof window === "undefined") return;
    initializedRef.current = true;

    try {
      // Check if already tracked in this session
      if (sessionStorage.getItem(STORAGE_KEY) && !shouldCreateNewSession()) {
        updateSessionActivity();
        return;
      }

      // Session management
      let sessionId = sessionStorage.getItem(SESSION_ID_KEY);
      if (!sessionId || shouldCreateNewSession()) {
        sessionId = generateUniqueId();
        sessionStorage.setItem(SESSION_ID_KEY, sessionId);
        sessionStorage.removeItem(STORAGE_KEY); // Reset tracking for new session
      }

      updateSessionActivity();
      
      const payload = buildTrackingPayload(sessionId);

      // Skip sending from internal admin/auth pages
      const path = window.location.pathname || '';
      if (path.startsWith('/admin') || path.startsWith('/admin2') || path.startsWith('/auth')) {
        return;
      }

      // Enhanced retry mechanism with exponential backoff
  const attemptSend = async (attempt = 0) => {
        if (attempt > MAX_RETRIES) return;

        try {
          const success = await robustFetch(TRACK_URL, payload);
          
          if (success) {
            sessionStorage.setItem(STORAGE_KEY, "true");
            // Optional: Trigger custom event for other components
            window.dispatchEvent(new CustomEvent('tracking:success'));
            return;
          }
        } catch (error) {
          // Silent fail - will retry
        }

        // Exponential backoff with jitter
        const backoff = RETRY_BASE_MS * Math.pow(2, attempt) + Math.random() * 100;
        await new Promise(resolve => setTimeout(resolve, backoff));
        return attemptSend(attempt + 1);
      };

      // Start tracking with low priority (using requestIdleCallback if available)
      if ('requestIdleCallback' in window) {
    if (window.requestIdleCallback) {
      window.requestIdleCallback(() => attemptSend(), { timeout: 2000 });
    } else {
      setTimeout(() => attemptSend(), 2000);
    }
      } else {
        setTimeout(() => attemptSend(), 100);
      }

      // Set up session renewal on user interaction
      const renewSession = () => {
        updateSessionActivity();
        // Remove event listeners after first interaction to avoid over-tracking
        ['click', 'keypress', 'scroll'].forEach(event => {
          window.removeEventListener(event, renewSession);
        });
      };

      ['click', 'keypress', 'scroll'].forEach(event => {
        window.addEventListener(event, renewSession, { once: true, passive: true });
      });

    } catch (error) {
      // Graceful degradation - don't break the app
      console.warn('Enhanced tracking failed gracefully:', error);
    }
  }, []);

  return null;
}

// Optional: Hook for other components to check tracking status
export function useTrackingStatus() {
  const [isTracked, setIsTracked] = useState(false);

  useEffect(() => {
    const handler = () => setIsTracked(true);
    window.addEventListener('tracking:success', handler);
    return () => window.removeEventListener('tracking:success', handler);
  }, []);

  return isTracked;
}