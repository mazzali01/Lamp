import { ref, get, update } from "firebase/database";
import { bd } from "../firebase/config.js";

// Mantidos para compatibilidade caso alguma tela ainda importe essas funções/variáveis
export var file = null;
let selectedAvatarId = "default";

// Catálogo de avatares locais.
// Para adicionar mais opções, coloque as imagens em src/assets/img/avatars/
// e registre aqui (ex.: lamp1: new URL("../../assets/img/avatars/lamp1.webp", import.meta.url).href).
export const AVATAR_OPTIONS = {
    default: new URL("../../assets/img/userPFP.png", import.meta.url).href
};

function applyAvatarToDom(url) {
    const img = document.getElementById("pfp");
    if (img) {
        img.setAttribute("src", url);
    }

    const nav = document.getElementById("pfpNav");
    if (nav) {
        nav.setAttribute("src", url);
    }
}

export function getDefaultPhoto() {
    return AVATAR_OPTIONS.default;
}

export function selectAvatar(avatarId) {
    selectedAvatarId = AVATAR_OPTIONS[avatarId] ? avatarId : "default";
    applyAvatarToDom(AVATAR_OPTIONS[selectedAvatarId]);
    return selectedAvatarId;
}

export async function setAvatar(user, avatarId = selectedAvatarId) {
    if (!user) return "default";

    const safeId = AVATAR_OPTIONS[avatarId] ? avatarId : "default";
    await update(ref(bd, `user/${user.uid}`), { Avatar: safeId });
    applyAvatarToDom(AVATAR_OPTIONS[safeId]);
    return safeId;
}

// Mantém a assinatura antiga usada no cadastro/perfil, agora gravando no Realtime Database
export async function setPFP(user) {
    return setAvatar(user, selectedAvatarId);
}

export function getFile(e) {
    file = e?.target?.files?.[0] || null;
}

export function editFile(blob) {
    file = new File([blob], "userPFP.png", { type: "image/png" });
}

export function getPFP(user) {
    // Exibe o avatar padrão imediatamente enquanto busca a escolha salva no banco
    applyAvatarToDom(getDefaultPhoto());
    if (!user) return;

    const avatarRef = ref(bd, `user/${user.uid}/Avatar`);
    get(avatarRef)
        .then((snapshot) => {
            const avatarId = snapshot.val();
            const url = AVATAR_OPTIONS[avatarId] || getDefaultPhoto();
            applyAvatarToDom(url);
        })
        .catch((error) => {
            console.log("erro ao receber foto de perfil: " + error.message);
            applyAvatarToDom(getDefaultPhoto());
        });
}