import axios from 'axios';

/**
 * Extract platform and video ID from SNS URL
 */
export const parseVideoUrl = (url) => {
    // TikTok
    const tiktokMatch = url.match(/tiktok\.com\/@[\w.-]+\/video\/(\d+)/i) ||
        url.match(/vm\.tiktok\.com\/([\w]+)/i) ||
        url.match(/tiktok\.com.*[?&]v=(\d+)/i);
    if (tiktokMatch) {
        return { platform: 'Tiktok', videoId: tiktokMatch[1], url };
    }

    // YouTube Shorts
    const youtubeMatch = url.match(/youtube\.com\/shorts\/([\w-]+)/i) ||
        url.match(/youtu\.be\/([\w-]+)/i);
    if (youtubeMatch) {
        return { platform: 'Youtube', videoId: youtubeMatch[1], url };
    }

    // Instagram Reels
    const instagramMatch = url.match(/instagram\.com\/(?:p|reel|reels)\/([A-Za-z0-9_-]+)/i);
    if (instagramMatch) {
        return { platform: 'Instagram', videoId: instagramMatch[1], url };
    }

    return null;
};

/**
 * Generate embed HTML for different platforms
 */
export const generateEmbedHtml = async (platform, videoId, url) => {
    try {
        switch (platform) {
            case 'Tiktok':
                // TikTok oEmbed API (공식 API 사용)
                try {
                    const tiktokResponse = await axios.get(
                        `https://www.tiktok.com/oembed?url=${encodeURIComponent(url)}`,
                        { timeout: 5000 }
                    );
                    return {
                        embedHtml: tiktokResponse.data.html,
                        title: tiktokResponse.data.title || 'TikTok Video',
                        thumbnailUrl: tiktokResponse.data.thumbnail_url
                    };
                } catch (error) {
                    // Fallback: blockquote 방식
                    return {
                        embedHtml: `
              <blockquote class="tiktok-embed" cite="${url}" data-video-id="${videoId}" style="max-width: 605px;min-width: 325px;">
                <section>
                  <a target="_blank" title="TikTok" href="${url}">TikTok에서 보기</a>
                </section>
              </blockquote>
              <script async src="https://www.tiktok.com/embed.js"></script>
            `,
                        title: 'TikTok Video',
                        thumbnailUrl: null
                    };
                }

            case 'Youtube':
                // YouTube는 iframe으로 직접 임베드 (oEmbed 불필요)
                return {
                    embedHtml: `
            <iframe 
              width="100%" 
              height="560" 
              src="https://www.youtube.com/embed/${videoId}" 
              frameborder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
              allowfullscreen
              style="max-width: 315px; margin: 0 auto; display: block;"
            ></iframe>
          `,
                    title: 'YouTube Shorts',
                    thumbnailUrl: `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`
                };

            case 'Instagram':
                // Instagram blockquote 방식 (공식 임베드)
                return {
                    embedHtml: `
            <blockquote 
              class="instagram-media" 
              data-instgrm-permalink="${url}" 
              data-instgrm-version="14" 
              style="background:#FFF; border:0; border-radius:3px; box-shadow:0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15); margin: 1px; max-width:540px; min-width:326px; padding:0; width:99.375%; width:-webkit-calc(100% - 2px); width:calc(100% - 2px);">
              <div style="padding:16px;">
                <a href="${url}" style="background:#FFFFFF; line-height:0; padding:0 0; text-align:center; text-decoration:none; width:100%;" target="_blank">
                  Instagram에서 이 게시물 보기
                </a>
              </div>
            </blockquote>
            <script async src="//www.instagram.com/embed.js"></script>
          `,
                    title: 'Instagram Reel',
                    thumbnailUrl: null
                };

            default:
                throw new Error('Unsupported platform');
        }
    } catch (error) {
        console.error('Error generating embed HTML:', error.message);

        // Fallback: 플랫폼별 기본 임베드
        if (platform === 'Youtube') {
            return {
                embedHtml: `
          <iframe 
            width="100%" 
            height="560" 
            src="https://www.youtube.com/embed/${videoId}" 
            frameborder="0" 
            allowfullscreen
            style="max-width: 315px; margin: 0 auto; display: block;"
          ></iframe>
        `,
                title: 'YouTube Shorts',
                thumbnailUrl: null
            };
        }

        // 기타 플랫폼은 링크로 표시
        return {
            embedHtml: `
        <div class="video-placeholder" style="padding: 40px; text-align: center; background: rgba(255,255,255,0.05); border-radius: 12px;">
          <p style="margin-bottom: 16px;">📹 ${platform} 영상</p>
          <a href="${url}" target="_blank" rel="noopener noreferrer" style="color: #667eea; text-decoration: none;">
            원본 영상 보기 →
          </a>
        </div>
      `,
            title: `${platform} Video`,
            thumbnailUrl: null
        };
    }
};

/**
 * Validate if video URL is accessible
 */
export const validateVideoUrl = async (url) => {
    try {
        const response = await axios.head(url, { timeout: 5000 });
        return response.status === 200;
    } catch (error) {
        // URL이 접근 불가능해도 임베드는 시도 (CORS 등의 이유로 실패할 수 있음)
        return true;
    }
};
