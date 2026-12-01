import type { NextConfig } from "next";

// O <ViewTransition> do React agora é estável (React 19.3) e o Next.js 16.3+
// integra as navegações automaticamente — o antigo `experimental.viewTransition`
// foi removido. A opção `eslint` também não existe mais no next.config
// (o `next build` não roda mais o lint).
const nextConfig: NextConfig = {};

export default nextConfig;
