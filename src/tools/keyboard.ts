export const keys = {
    ArrowUp: false,
    ArrowDown: false,
    ArrowLeft: false,
    ArrowRight: false,
    
    z: false,
    q: false,
    s: false,
    d: false
};

export function isUp(): boolean {
	return keys.ArrowUp || keys.z;
}

export function isDown(): boolean {
	return keys.ArrowDown || keys.s;
}

export function isLeft(): boolean {
	return keys.ArrowLeft || keys.q;
}

export function isRight(): boolean {
	return keys.ArrowRight || keys.d;
}

document.addEventListener('keydown', e => {
    if (e.key in keys) {
        keys[e.key as keyof typeof keys] = true;
    }
});

document.addEventListener('keyup', e => {
    if (e.key in keys) {
        keys[e.key as keyof typeof keys] = false;
    }
});