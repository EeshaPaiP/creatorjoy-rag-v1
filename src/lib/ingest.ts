import { YoutubeTranscript } from 'youtube-transcript';

export async function fetchContent(url: string) {
  // 1. YouTube Handler
  if (url.includes('youtube.com') || url.includes('youtu.be')) {
    try {
      const videoId = url.split('v=')[1]?.split('&')[0] || url.split('/').pop();
      if (!videoId) return "Error: Invalid YouTube URL format.";
      const transcript = await YoutubeTranscript.fetchTranscript(videoId);
      return `YouTube Video (${videoId}) Transcript: ` + transcript.map(t => t.text).join(' ');
    } catch (e) {
      return "Notice: YouTube transcript is disabled or unavailable for this video.";
    }
  } 
  
  // 2. Instagram Handler
  if (url.includes('instagram.com')) {
    // Providing context helps the LLM use its 'internal knowledge' of viral IG trends
    return `Target Source: Instagram Reel (${url}). Analysis Focus: Short-form visual pacing and metadata-based engagement.`;
  }

  // 3. Facebook Handler (New!)
  if (url.includes('facebook.com') || url.includes('fb.watch')) {
    return `Target Source: Facebook Reel/Video (${url}). Analysis Focus: Older demographic engagement and shareability patterns.`;
  }

  return `General Source: ${url}`;
}