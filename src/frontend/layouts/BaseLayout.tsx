import type { FC, PropsWithChildren } from 'hono/jsx';

interface BaseLayoutProps extends PropsWithChildren {
  title?: string;
  description?: string;
}

export const BaseLayout: FC<BaseLayoutProps> = (props) => {
  return (
    <html lang="id">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{props.title ? `${props.title} - HonoCMS` : 'Hono CMS Starterkit'}</title>
        <meta name="description" content={props.description || "CMS Starterkit with Hono and HTMX"} />
        
        {/* Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />

        {/* Global Styles */}
        <link rel="stylesheet" href="/css/style.css" />

        {/* HTMX & _hyperscript */}
        <script src="https://unpkg.com/htmx.org@2.0.0"></script>
        <script src="https://unpkg.com/hyperscript.org@0.9.12"></script>
      </head>
      <body>
        {props.children}
        <script src="/js/app.js"></script>
      </body>
    </html>
  );
};
