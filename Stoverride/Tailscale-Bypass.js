name: |-
  🌐 Tailscale-Bypass
desc: |-
  Tailscale 內網穿透 屏蔽
icon: |-
  https://raw.githubusercontent.com/Laimeiyunzn/Proxy-Mount/Stoverride/Picture/Tailscale.png
category: |-
  Tailscale 內網穿透 屏蔽

function main(config) {
  config.tun = config.tun || {};
  
  // 强制开启 auto-route 兼容模式并排除 Tailscale 网段
  const skipRoutes = config.tun['skip-route'] || [];
  const tailscaleCIDRs = ['100.64.0.0/10', 'fd7a:115c:a1e0::/48'];
  
  tailscaleCIDRs.forEach(cidr => {
    if (!skipRoutes.includes(cidr)) {
      skipRoutes.push(cidr);
    }
  });
  
  config.tun['skip-route'] = skipRoutes;
  return config;
}
