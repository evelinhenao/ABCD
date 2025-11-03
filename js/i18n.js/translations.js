// Todas las traducciones organizadas por idioma y sección
const translations = {
    es: {
        // Navegación y header
        header: {
            home: "Inicio",
            methods: "Métodos",
            resources: "Recursos", 
            community: "Comunidad",
            login: "Iniciar Sesión",
            register: "Registrarse",
            logout: "Cerrar Sesión",
            welcome: "¡Hola, {name}!"
        },
        
        // Página principal
        home: {
            title: "Aprende Idiomas de Forma Interactiva",
            subtitle: "Selecciona un idioma en el mapa para comenzar tu viaje de aprendizaje",
            description: "Nuestra plataforma combina metodologías probadas con tecnología moderna para hacer tu aprendizaje efectivo y divertido.",
            mapTitle: "Selecciona un Idioma",
            startLearning: "Comenzar a Aprender"
        },
        
        // Idiomas disponibles
        languages: {
            japanese: "Japonés",
            korean: "Coreano", 
            chinese: "Chino Mandarín",
            french: "Francés",
            english: "Inglés",
            spanish: "Español"
        },
        
        // Categorías de aprendizaje
        categories: {
            alphabet: "Alfabeto",
            vocabulary: "Vocabulario",
            grammar: "Gramática",
            conversation: "Conversación",
            pronunciation: "Pronunciación",
            culture: "Cultura",
            listening: "Comprensión Auditiva"
        },
        
        // Formularios
        forms: {
            name: "Nombre Completo",
            email: "Correo Electrónico", 
            password: "Contraseña",
            confirmPassword: "Confirmar Contraseña",
            submit: "Enviar",
            loginTitle: "Iniciar Sesión",
            registerTitle: "Registrarse",
            switchToLogin: "¿Ya tienes cuenta? Inicia sesión aquí",
            switchToRegister: "¿No tienes cuenta? Regístrate aquí"
        },
        
        // Mensajes
        messages: {
            loginSuccess: "¡Inicio de sesión exitoso!",
            registerSuccess: "¡Registro exitoso!",
            passwordMismatch: "Las contraseñas no coinciden",
            emailExists: "Este correo ya está registrado"
        }
    },
    
    en: {
        header: {
            home: "Home",
            methods: "Methods", 
            resources: "Resources",
            community: "Community",
            login: "Log In",
            register: "Sign Up",
            logout: "Log Out",
            welcome: "Hello, {name}!"
        },
        home: {
            title: "Learn Languages Interactively",
            subtitle: "Select a language on the map to begin your learning journey",
            description: "Our platform combines proven methodologies with modern technology to make your learning effective and fun.",
            mapTitle: "Select a Language", 
            startLearning: "Start Learning"
        },
        // ... más traducciones en inglés
    },
    
    fr: {
        header: {
            home: "Accueil",
            methods: "Méthodes",
            resources: "Ressources",
            community: "Communauté", 
            login: "Se Connecter",
            register: "S'inscrire",
            logout: "Se Déconnecter",
            welcome: "Bonjour, {name}!"
        },
        home: {
            title: "Apprenez les Langues de Manière Interactive",
            subtitle: "Sélectionnez une langue sur la carte pour commencer votre voyage d'apprentissage",
            description: "Notre plateforme combine des méthodologies éprouvées avec une technologie moderne pour rendre votre apprentissage efficace et amusant.",
            mapTitle: "Sélectionnez une Langue",
            startLearning: "Commencer à Apprendre"
        },
        // ... más traducciones en francés
    },
    
    ja: {
        header: {
            home: "ホーム",
            methods: "メソッド",
            resources: "リソース",
            community: "コミュニティ",
            login: "ログイン",
            register: "登録",
            logout: "ログアウト", 
            welcome: "こんにちは、{name}さん！"
        },
        home: {
            title: "インタラクティブに言語を学ぶ",
            subtitle: "マップ上の言語を選択して、学習の旅を始めましょう",
            description: "私たちのプラットフォームは、実証された方法論と現代技術を組み合わせて、効果的で楽しい学習を実現します。",
            mapTitle: "言語を選択",
            startLearning: "学習を始める"
        },
        // ... más traducciones en japonés
    },
    
    ko: {
        header: {
            home: "홈",
            methods: "방법",
            resources: "자원", 
            community: "커뮤니티",
            login: "로그인",
            register: "가입하기",
            logout: "로그아웃",
            welcome: "안녕하세요, {name}님!"
        },
        home: {
            title: "대화형으로 언어 배우기",
            subtitle: "지도에서 언어를 선택하여 학습 여정을 시작하세요",
            description: "우리 플랫폼은 검증된 방법론과 현대 기술을 결합하여 효과적이고 재미있는 학습을 제공합니다.",
            mapTitle: "언어 선택",
            startLearning: "학습 시작하기"
        },
        // ... más traducciones en coreano
    },
    
    zh: {
        header: {
            home: "首页",
            methods: "方法",
            resources: "资源",
            community: "社区",
            login: "登录", 
            register: "注册",
            logout: "退出登录",
            welcome: "你好，{name}！"
        },
        home: {
            title: "互动学习语言",
            subtitle: "在地图上选择一种语言开始您的学习之旅",
            description: "我们的平台结合了经过验证的方法和现代技术，使您的学习既有效又有趣。",
            mapTitle: "选择语言",
            startLearning: "开始学习"
        },
        // ... más traducciones en chino
    }
};