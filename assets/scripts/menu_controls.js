// Focus Area Function for Menu Buttons
// This function triggers camera zoom animation when menu buttons are clicked

window.focusArea = function(area) {
    console.log('Focus Area clicked:', area);
    
    // Wait for the v3d app to be initialized
    if (!window.v3d || !window.v3d.apps || !window.v3d.apps[0]) {
        console.warn('V3D app not initialized yet');
        setTimeout(() => window.focusArea(area), 500);
        return;
    }
    
    const app = window.v3d.apps[0];
    
    // Define camera location and focus objects for each area
    const areaConfigs = {
        'inbound': {
            location: 'building_B_location',
            focus: 'building_B_focus',
            roof: 'building_B_roof'
        },
        'storage': {
            location: 'building_A_location',
            focus: 'building_A_focus',
            roof: 'building_A_roof'
        },
        'cold': {
            location: 'building_C_location',
            focus: 'building_C_focus',
            roof: 'building_C_roof'
        },
        'outbound': {
            location: 'building_D_location',
            focus: 'building_D_focus',
            roof: 'building_D_roof'
        }
    };
    
    const config = areaConfigs[area];
    
    if (!config) {
        console.warn('Unknown area:', area);
        return;
    }
    
    // Find the location and focus objects
    let locationObj = null;
    let focusObj = null;
    let roofObj = null;
    
    app.scene.traverse(obj => {
        if (obj.name === config.location) locationObj = obj;
        if (obj.name === config.focus) focusObj = obj;
        if (obj.name === config.roof) roofObj = obj;
    });
    
    if (!locationObj || !focusObj) {
        console.warn('Target objects not found:', config);
        return;
    }
    
    const camera = app.camera;
    const camPos = locationObj.getWorldPosition(new window.v3d.Vector3());
    const targetPos = focusObj.getWorldPosition(new window.v3d.Vector3());
    
    // Show all objects first
    app.scene.traverse(obj => {
        if (obj.name === 'scene_assemble') {
            obj.visible = true;
        }
    });
    
    // Animate camera movement
    if (app.controls && app.controls.tween) {
        app.controls.tween(camPos, targetPos, 2, function() {
            console.log('Camera animation completed for:', area);
            
            // Hide roof after animation completes
            if (roofObj) {
                roofObj.visible = false;
            }
        }, 1);
    } else {
        // Fallback: instant camera movement
        camera.position.copy(camPos);
        camera.lookAt(targetPos);
        
        if (roofObj) {
            roofObj.visible = false;
        }
    }
};
