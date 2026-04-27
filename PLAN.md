# SonicStream: Implementation Roadmap

## 1. Project Identity
- **Name**: SonicStream
- **Motto**: "High-Fidelity Audio Archiving"
- **Aesthetic**: Modern Obsidian (Recipe: Hardware/Specialist Tool)

## 2. Technical Stack
- **Frontend**: React 19, Tailwind CSS v4, Framer Motion
- **Backend**: Express (Full-stack Node.js)
- **API integrations**: 
  - Spotify Web API (Metadata, OAuth)
  - YouTube Data API / Search Mirroring (Audio Matching)
  - Audio Conversion Proxy

## 3. Implementation Phases

### Phase 1: Branding & Landing (CURRENT)
- [ ] Implement technical "Hardware" UI aesthetic.
- [ ] Create interactive URL input with paste detection.
- [ ] Build basic playlist/track card components.

### Phase 2: Spotify Connectivity
- [ ] Implement OAuth 2.0 Flow.
- [ ] Fetch User Playlists and Track Metadata.
- [ ] Display high-resolution album art and technical track details (ISRC, BPM, Key).

### Phase 3: The Matching Engine
- [ ] Build server-side logic to match Spotify ISRC/Metadata with YouTube audio.
- [ ] Implement "Match Confidence" scoring to ensure correct versions (Live vs Studio).

### Phase 4: Download & Export
- [ ] Integrated audio download bridge.
- [ ] Batch download (Zip) for playlists.
- [ ] ID3 Tag injection (Ensures downloaded files have correct metadata).

## 4. Design Specifics
- **Primary Color**: `#1DB954` (Spotify Green)
- **Background**: `#090909` (Obsidian)
- **Accents**: Neon glow for active processing states.
- **Fonts**: Space Grotesk (Headers), JetBrains Mono (Data/Status).
