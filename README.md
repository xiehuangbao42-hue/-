<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>谢皇宝 - 个人作品集</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <!-- 导航栏 -->
    <nav class="navbar">
        <div class="navbar-container">
            <div class="logo">XHB</div>
            <ul class="nav-menu">
                <li><a href="#home" class="nav-link">首页</a></li>
                <li><a href="#about" class="nav-link">关于我</a></li>
                <li><a href="#projects" class="nav-link">项目展示</a></li>
                <li><a href="#contact" class="nav-link">联系我</a></li>
            </ul>
            <div class="hamburger">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>
    </nav>

    <!-- 首页/Hero 区域 -->
    <section id="home" class="hero">
        <div class="hero-content">
            <h1 class="hero-title">Hi, I'm <span class="gradient-text">谢皇宝</span></h1>
            <p class="hero-subtitle">全栈开发者 | 创意设计师 | 代码艺术家</p>
            <p class="hero-description">用代码创造美好的数字世界</p>
            <a href="#projects" class="cta-button">查看我的作品</a>
        </div>
        <div class="hero-animation">
            <div class="floating-box"></div>
        </div>
    </section>

    <!-- 关于我 -->
    <section id="about" class="about">
        <div class="container">
            <h2 class="section-title">关于我</h2>
            <div class="about-content">
                <div class="about-text">
                    <p>我是一名充满热情的开发者，专注于创建优雅、高效的网络应用程序。</p>
                    <p>我拥有丰富的前端和后端开发经验，热爱学习新技术，不断挑战自我。</p>
                    <div class="skills">
                        <h3>我的技能</h3>
                        <div class="skill-tags">
                            <span class="skill-tag">HTML</span>
                            <span class="skill-tag">CSS</span>
                            <span class="skill-tag">JavaScript</span>
                            <span class="skill-tag">React</span>
                            <span class="skill-tag">Node.js</span>
                            <span class="skill-tag">Git</span>
                        </div>
                    </div>
                </div>
                <div class="about-image">
                    <div class="avatar-placeholder"></div>
                </div>
            </div>
        </div>
    </section>

    <!-- 项目展示 -->
    <section id="projects" class="projects">
        <div class="container">
            <h2 class="section-title">精选项目</h2>
            <div class="projects-grid">
                <!-- 项目卡片 1 -->
                <div class="project-card">
                    <div class="project-image">
                        <div class="project-placeholder"></div>
                        <div class="project-overlay">
                            <a href="#" class="project-link">查看项目</a>
                        </div>
                    </div>
                    <div class="project-content">
                        <h3>电商平台</h3>
                        <p>一个功能完整的在线购物平台，包含商品展示、购物车、订单管理等功能。</p>
                        <div class="project-tags">
                            <span>React</span>
                            <span>Node.js</span>
                            <span>MongoDB</span>
                        </div>
                    </div>
                </div>

                <!-- 项目卡片 2 -->
                <div class="project-card">
                    <div class="project-image">
                        <div class="project-placeholder"></div>
                        <div class="project-overlay">
                            <a href="#" class="project-link">查看项目</a>
                        </div>
                    </div>
                    <div class="project-content">
                        <h3>任务管理应用</h3>
                        <p>支持实时同步的任务管理工具，帮助团队提高工作效率。</p>
                        <div class="project-tags">
                            <span>Vue</span>
                            <span>Firebase</span>
                            <span>WebSocket</span>
                        </div>
                    </div>
                </div>

                <!-- 项目卡片 3 -->
                <div class="project-card">
                    <div class="project-image">
                        <div class="project-placeholder"></div>
                        <div class="project-overlay">
                            <a href="#" class="project-link">查看项目</a>
                        </div>
                    </div>
                    <div class="project-content">
                        <h3>数据可视化平台</h3>
                        <p>交互式数据分析和可视化平台，支持多种图表类型和实时数据更新。</p>
                        <div class="project-tags">
                            <span>D3.js</span>
                            <span>Python</span>
                            <span>Flask</span>
                        </div>
                    </div>
                </div>

                <!-- 项目卡片 4 -->
                <div class="project-card">
                    <div class="project-image">
                        <div class="project-placeholder"></div>
                        <div class="project-overlay">
                            <a href="#" class="project-link">查看项目</a>
                        </div>
                    </div>
                    <div class="project-content">
                        <h3>社交媒体应用</h3>
                        <p>功能丰富的社交平台，支持用户认证、消息推送、媒体上传等特性。</p>
                        <div class="project-tags">
                            <span>React</span>
                            <span>GraphQL</span>
                            <span>AWS</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- 联系我 -->
    <section id="contact" class="contact">
        <div class="container">
            <h2 class="section-title">联系我</h2>
            <p class="contact-subtitle">有任何问题或合作机会？欢迎联系我！</p>
            
            <div class="contact-content">
                <form class="contact-form" id="contactForm">
                    <div class="form-group">
                        <input type="text" placeholder="你的名字" required>
                    </div>
                    <div class="form-group">
                        <input type="email" placeholder="你的邮箱" required>
                    </div>
                    <div class="form-group">
                        <textarea placeholder="你的消息" rows="5" required></textarea>
                    </div>
                    <button type="submit" class="submit-button">发送消息</button>
                </form>

                <div class="contact-info">
                    <div class="info-item">
                        <h3>📧 邮箱</h3>
                        <p><a href="mailto:your-email@example.com">your-email@example.com</a></p>
                    </div>
                    <div class="info-item">
                        <h3>💼 LinkedIn</h3>
                        <p><a href="https://linkedin.com" target="_blank">my-linkedin-profile</a></p>
                    </div>
                    <div class="info-item">
                        <h3>🐙 GitHub</h3>
                        <p><a href="https://github.com/xiehuangbao42-hue" target="_blank">@xiehuangbao42-hue</a></p>
                    </div>
                    <div class="info-item">
                        <h3>🐦 Twitter</h3>
                        <p><a href="https://twitter.com" target="_blank">@myhandle</a></p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- 页脚 -->
    <footer class="footer">
        <div class="container">
            <p>&copy; 2024 谢皇宝. 保留所有权利。</p>
            <p>用 ❤️ 和代码打造</p>
        </div>
    </footer>

    <script src="script.js"></script>
</body>
</html>
