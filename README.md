<p align="center">
  <a href="https://youtu.be/9agtjb2kx98" target="_blank">
    <img src="https://img.youtube.com/vi/9agtjb2kx98/maxresdefault.jpg" alt="FlexxyDrive Ride Takeover Demo Video" width="100%" />
  </a>
</p>

<p align="center">
  <a href="https://youtu.be/9agtjb2kx98" target="_blank">
    <b>▶ Watch the Live Demo →</b>
  </a>
</p>

---

# FlexxyDrive Ride Request

A full-screen Ride Request Takeover system built with **React Native**, **Expo (Managed Workflow)**, and **TypeScript**.

Developed to maximize driver acceptance rates by replacing complex text interfaces with an immediate, tactile-focused interaction layer.


## Key Features

- **Z-Axis Depth Hierarchy:** The interactive Dark Mode map lives at $Z_0$. The 80% height Takeover Sheet sits at $Z_1$. The detached bottomsheet style Counter Offer Sheet floats at $Z_2$.
- **"Flight Ticket" Route Timeline:** Displays pickup and dropoff points in a continuous, elegant vertical line, aligning addresses directly with their live ETAs.
- **Swipe-to-Accept:** Prevents accidental accepts while driving. Powered by native-thread `react-native-reanimated` for smooth 60fps native feels.
- **Tactile Haptics:** Radial ticking haptics system.
- **Unified Price Stepper:** Encapsulates financial adjustments inside a single, secure-feeling action.
- **Defensive API Fallback Engine:** Automatically detects if a Google API Key is unbilled or fails, silently falling back to a realistic pre-calculated metrics without disrupting the simulation.

---

## 🛠️ Installation & Setup

1.  **Clone and Install Dependencies:**
    ```bash
    npm install
    ```
2.  **Configure Environment Variables:**
    Create a `.env` file in the root directory:
    ```env
    EXPO_PUBLIC_GOOGLE_MAPS_API_KEY=YOUR_GOOGLE_MAPS_API_KEY
    ```
3.  **Run the Project:**
    ```bash
    npx expo start
    ```
    _Open in Expo Go (iOS/Android) or build locally with development builds._

---

## The Developer Simulator

To test the system under active, backgrounded, and closed states:

1.  Navigate to the **Developer Hub** in the drawer menu.
2.  Tap **Incoming Ride**. The card spinner will activate as it concurrently queries Google Maps Geocoding & Distance Matrix APIs.
3.  **Foreground Test:** Staring at the screen will trigger an instant transition to the map screen in exactly 5 seconds, mounting the takeover.
4.  **Background/Closed Test:** Tap the button, then immediately minimize (or close) the app or lock your screen. A native OS notification will arrive in 5 seconds. Tapping the banner deep-links the app forward to the takeover.

---

## Architectural Explanations

### 1. How ETA is Calculated

- **The Pipeline:** The app concurrently queries Google's **Distance Matrix API**.
- **Computation:** It calculates the driving road distance (km) and travel duration (minutes) between:
  1.  _Leg 1:_ Driver's current position $\to$ Pickup point.
  2.  _Leg 2:_ Pickup point $\to$ Dropoff point.
- **Fallback:** If the API Key fails, the app uses pre-calculated geographical routes mapped to 4 real coordinates.

### 2. How Traffic Data is Obtained

- **Live Tracking:** Passed using Google’s real-time traffic predictive models by appending `departure_time=now` to the Distance Matrix requests.
- **Surge Pricing integration:** The API returns `duration` (base driving time) and `duration_in_traffic` (real-time gridlock duration). If the traffic duration exceeds the base duration, the pricing engine applies a **Traffic Surge Multiplier** to the fare to protect driver margins.

### 3. Limitations & Assumptions

- **Simulator Bounds:** The app uses local push scheduling to mimic network dispatches. Real production dispatches utilize persistent bi-directional WebSockets/MQTT.
- **Google Maps Billing:** Google enforces hard-blocks on APIs if billing is unlinked on the GCP console. I assumed this limitation and built an OSRM fallback to keep the app as crash-proof as possible.
- **Automatic Screen Takeovers:** On iOS, Apple’s sandbox prevents an app from waking up the screen with custom UI from a closed state. The driver _must_ interact with the notification banner. On Android, we can fully automate screen wakeups.
