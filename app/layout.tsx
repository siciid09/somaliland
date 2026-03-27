export const metadata = {
  title: 'Embassy of the Republic of Somaliland to the State of Israel',
  description: 'Official Web Portal',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script src="https://cdn.tailwindcss.com"></script>
        <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" rel="stylesheet" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              tailwind.config = {
                theme: {
                  extend: {
                    colors: {
                      gov: {
                        black: '#050505',
                        charcoal: '#111111',
                        green: '#00A859',
                        red: '#D92A1C',
                        white: '#FFFFFF',
                        gray: '#2A2A2A'
                      }
                    },
                    fontFamily: {
                      sans: ['Inter', 'sans-serif'],
                      serif: ['Playfair Display', 'serif'],
                    }
                  }
                }
              }
            `,
          }}
        />
        <style dangerouslySetInnerHTML={{
          __html: `
            @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,600;1,600&display=swap');
            
            body { font-family: 'Inter', sans-serif; }
            h1, h2, h3, h4, h5, h6 { font-family: 'Playfair Display', serif; }

            .nav-item { position: relative; display: inline-block; }
            .dropdown-menu { 
                display: none; opacity: 0; transform: translateY(10px); 
                transition: all 0.2s ease; position: absolute; top: 100%; pt-2; 
            }
            .dropdown-menu::before { content: ''; position: absolute; top: -10px; left: 0; width: 100%; height: 10px; }
            .nav-item:hover .dropdown-menu { display: block; opacity: 1; transform: translateY(0); }

            .slide { opacity: 0; transition: opacity 1.5s ease-in-out; position: absolute; inset: 0; z-index: 0; }
            .slide.active { opacity: 1; z-index: 1; }

            .no-scrollbar::-webkit-scrollbar { display: none; }
            .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }

            .img-portrait { aspect-ratio: 800 / 1200; object-fit: cover; width: 100%; }

            .hover-lift { transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.4s ease; }
            .hover-lift:hover { transform: translateY(-8px); box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5); }
            
            .img-zoom-container { overflow: hidden; }
            .img-zoom { transition: transform 0.7s ease; }
            .group-hover\\:zoom:hover .img-zoom { transform: scale(1.08); }

            .tricolor-divider { display: flex; height: 4px; width: 100%; }
            .tricolor-divider .c-green { flex: 1; background-color: #00A859; }
            .tricolor-divider .c-white { flex: 1; background-color: #FFFFFF; }
            .tricolor-divider .c-red { flex: 1; background-color: #D92A1C; }

            #mobile-menu { transition: transform 0.3s ease-in-out; }
            
            .ambassador-img { transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1); }
            .ambassador-wrapper:hover .ambassador-img { 
                transform: scale(1.03) rotate(-1deg);
                box-shadow: 0 25px 50px -12px rgba(0, 168, 89, 0.25);
            }

            .ambassador-quote { position: relative; }
            .ambassador-quote::before {
                content: '\\201C'; position: absolute; top: -40px; left: -10px;
                font-size: 8rem; color: rgba(0, 168, 89, 0.15); font-family: 'Playfair Display', serif;
                line-height: 1; pointer-events: none;
            }

            #progress-container {
                padding: 3px; 
            }
          `
        }} />
      </head>
      <body className="bg-gov-black text-gray-200 antialiased selection:bg-gov-red selection:text-white relative overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}