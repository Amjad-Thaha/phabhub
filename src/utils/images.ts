// Helper to get initials avatar dynamically
export function getInitialsAvatar(name: string): string {
  const cleanName = name.trim().toUpperCase();
  const initial = cleanName ? cleanName[0] : '?';
  
  // Create a clean, consistent canvas-based avatar
  const canvas = document.createElement('canvas');
  canvas.width = 120;
  canvas.height = 120;
  const ctx = canvas.getContext('2d');
  
  if (ctx) {
    // Generate color hash based on username
    let hash = 0;
    for (let i = 0; i < cleanName.length; i++) {
      hash = cleanName.charCodeAt(i) + ((hash << 5) - hash);
    }
    const colors = [
      '#2a7fff', // Phabhub blue
      '#4CAF50', // green
      '#FF9800', // orange
      '#E91E63', // pink
      '#9C27B0', // purple
      '#00BCD4', // cyan
      '#3F51B5'  // indigo
    ];
    const color = colors[Math.abs(hash) % colors.length];

    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(60, 60, 60, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = 'bold 50px "Baloo Tamma 2", sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(initial, 60, 60);
  }
  return canvas.toDataURL();
}

// Beautiful fallback Unsplash photos for posts if original files are missing
export function getPostFallbackImage(id: number, des?: string): string {
  // Preset list of beautiful public Unsplash images to use
  const fallbacks = [
    'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&auto=format&fit=crop&q=80', // landscape
    'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&auto=format&fit=crop&q=80', // misty forest
    'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=800&auto=format&fit=crop&q=80', // forest trail
    'https://images.unsplash.com/photo-1472214222541-d510753a4907?w=800&auto=format&fit=crop&q=80', // meadow
    'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&auto=format&fit=crop&q=80', // mountains
    'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&auto=format&fit=crop&q=80', // Yosemite
    'https://images.unsplash.com/photo-1433832597046-4f10e10ac764?w=800&auto=format&fit=crop&q=80', // hot air balloon
    'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?w=800&auto=format&fit=crop&q=80', // tree sunlight
    'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&auto=format&fit=crop&q=80'  // street art
  ];

  if (des) {
    const lowercaseDes = des.toLowerCase();
    if (lowercaseDes.includes('cartoon')) {
      return 'https://images.unsplash.com/photo-1560942485-b2a11cc13456?w=800&auto=format&fit=crop&q=80'; // 3D cartoon render
    }
    if (lowercaseDes.includes('logo')) {
      return 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&auto=format&fit=crop&q=80'; // abstract logo shape
    }
    if (lowercaseDes.includes('krish')) {
      return 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&auto=format&fit=crop&q=80'; // magical vector style
    }
  }
  
  return fallbacks[id % fallbacks.length];
}

// Helper to split pictures robustly, handling commas in base64 strings and custom dividers
export function splitPics(picsString: string | undefined | null): string[] {
  if (!picsString) return [];
  if (picsString.includes('|')) {
    return picsString.split('|').filter(p => p.trim());
  }
  if (picsString.includes('data:')) {
    return picsString.split(/,(?=data:)/).map(p => p.trim()).filter(Boolean);
  }
  return picsString.split(',').map(p => p.trim()).filter(Boolean);
}
