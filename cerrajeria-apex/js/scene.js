// Capa 3D: Mecanismo de cerradura fotorrealista abstracto
(function initScene() {
    if (typeof THREE === 'undefined') {
        console.warn('Three.js no cargado. Degradando a sin 3D.');
        return;
    }

    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;

    // Detectar móvil para degradación de rendimiento
    const isMobile = window.innerWidth < 900;

    // Escena y Cámara
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a0805, 0.04);

    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0, 10);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: !isMobile });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(isMobile ? 1 : Math.min(window.devicePixelRatio, 2));
    if (!isMobile) {
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    }

    // Luces
    const ambientLight = new THREE.AmbientLight(0x1a1a24, 0.4); // Fill azulada tenue
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffeedd, 1.2); // Key cálida
    keyLight.position.set(5, 5, 5);
    if (!isMobile) {
        keyLight.castShadow = true;
        keyLight.shadow.mapSize.width = 1024;
        keyLight.shadow.mapSize.height = 1024;
    }
    scene.add(keyLight);

    const rimLight = new THREE.SpotLight(0xc9a961, 2); // Rim dorada
    rimLight.position.set(-5, 5, -5);
    rimLight.lookAt(0, 0, 0);
    scene.add(rimLight);

    // Grupo de la cerradura
    const lockGroup = new THREE.Group();
    scene.add(lockGroup);

    // Materiales
    const brassMaterial = new THREE.MeshStandardMaterial({
        color: 0xc9a961,
        metalness: 0.8,
        roughness: 0.3,
    });
    const darkMetalMaterial = new THREE.MeshStandardMaterial({
        color: 0x1a120a,
        metalness: 0.9,
        roughness: 0.4,
    });

    // Cilindro exterior (Cuerpo de la cerradura)
    const outerGeo = new THREE.CylinderGeometry(3, 3, 4, 32);
    const outerCylinder = new THREE.Mesh(outerGeo, darkMetalMaterial);
    outerCylinder.rotation.x = Math.PI / 2;
    if (!isMobile) outerCylinder.receiveShadow = true;
    lockGroup.add(outerCylinder);

    // Cilindro interior (Rotor)
    const innerGeo = new THREE.CylinderGeometry(1.5, 1.5, 4.2, 32);
    const innerCylinder = new THREE.Mesh(innerGeo, brassMaterial);
    innerCylinder.rotation.x = Math.PI / 2;
    if (!isMobile) {
        innerCylinder.castShadow = true;
        innerCylinder.receiveShadow = true;
    }
    lockGroup.add(innerCylinder);

    // Pitones (Pines flotantes)
    for (let i = 0; i < 5; i++) {
        const pinGeo = new THREE.CylinderGeometry(0.2, 0.2, 1.5, 16);
        const pin = new THREE.Mesh(pinGeo, brassMaterial);
        pin.position.set(0, 1.5 + Math.random() * 0.5, -1.5 + i * 0.75);
        if (!isMobile) {
            pin.castShadow = true;
            pin.receiveShadow = true;
        }
        lockGroup.add(pin);
    }

    lockGroup.rotation.y = -Math.PI / 4;
    lockGroup.position.x = 2; // Desplazado a la derecha en desktop

    // Animación y Scroll logic
    let targetRotationY = -Math.PI / 4;
    let targetRotationZ = 0;
    let currentScroll = 0;

    window.addEventListener('scroll', () => {
        currentScroll = window.scrollY;
        const maxScroll = document.body.scrollHeight - window.innerHeight;
        const scrollPercent = currentScroll / maxScroll;
        
        // La cámara órbita y cambia altura
        camera.position.y = THREE.MathUtils.lerp(0, -3, scrollPercent);
        camera.position.x = THREE.MathUtils.lerp(0, -2, scrollPercent);
        
        // El rotor gira sutilmente como si girara una llave
        targetRotationZ = scrollPercent * Math.PI;
    }, { passive: true });

    // Resize handler
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
        
        if (window.innerWidth < 900) {
            lockGroup.position.x = 0; // Centrado en móvil
        } else {
            lockGroup.position.x = 2; // Derecha en desktop
        }
    });

    if (window.innerWidth < 900) lockGroup.position.x = 0;

    // Render loop
    const clock = new THREE.Clock();
    
    function animate() {
        requestAnimationFrame(animate);
        const time = clock.getElapsedTime();

        // Rotación continua sutil del grupo entero
        lockGroup.rotation.x = Math.sin(time * 0.2) * 0.1;
        
        // Lerp del rotor interior (simula abrir la cerradura al hacer scroll)
        innerCylinder.rotation.y = THREE.MathUtils.lerp(innerCylinder.rotation.y, targetRotationZ, 0.05);

        renderer.render(scene, camera);
    }
    
    animate();
})();