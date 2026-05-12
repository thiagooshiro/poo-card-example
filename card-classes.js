// card-classes.js
// Nenhuma dependência externa. Tudo autocontido.

// ------------------ UTILITÁRIOS DE MODAL ------------------
function openModal(popupElement) {
  popupElement.classList.add("popup_opened");
  
  popupElement.addEventListener("click", (e) => {
    if (e.target === popupElement) closeModal(popupElement);
  });
  
  const closeBtn = popupElement.querySelector(".popup__close");
  if (closeBtn) {
    const closeHandler = () => closeModal(popupElement);
    closeBtn.removeEventListener("click", closeHandler);
    closeBtn.addEventListener("click", closeHandler);
  }
}

function closeModal(popupElement) {
  popupElement.classList.remove("popup_opened");
}

let confirmModal = null;
function createConfirmModal() {
  if (confirmModal) return confirmModal;
  const div = document.createElement("div");
  div.className = "popup confirm-popup";
  div.innerHTML = `
    <div class="popup__container confirm-container">
      <button class="popup__close confirm-close">✕</button>
      <p class="confirm-message">Tem certeza?</p>
      <div class="confirm-buttons">
        <button class="confirm-yes">Sim, excluir</button>
        <button class="confirm-no">Cancelar</button>
      </div>
    </div>
  `;
  document.body.appendChild(div);
  confirmModal = div;
  return div;
}

function showConfirm(message) {
  const modal = createConfirmModal();
  const msgEl = modal.querySelector(".confirm-message");
  msgEl.textContent = message;
  closeModal(modal);
  openModal(modal);
  
  return new Promise((resolve) => {
    const yesBtn = modal.querySelector(".confirm-yes");
    const noBtn = modal.querySelector(".confirm-no");
    const closeX = modal.querySelector(".popup__close");
    
    const cleanup = () => {
      yesBtn.removeEventListener("click", onYes);
      noBtn.removeEventListener("click", onNo);
      if (closeX) closeX.removeEventListener("click", onCloseX);
      closeModal(modal);
    };
    const onYes = () => { cleanup(); resolve(true); };
    const onNo = () => { cleanup(); resolve(false); };
    const onCloseX = () => { cleanup(); resolve(false); };
    
    yesBtn.addEventListener("click", onYes);
    noBtn.addEventListener("click", onNo);
    if (closeX) closeX.addEventListener("click", onCloseX);
  });
}

// ------------------ CLASSE BASE CARD ------------------
class Card {
  constructor(name, link, templateSelector) {
    this._name = name;
    this._link = link;
    this._templateSelector = templateSelector;
  }

  _cloneTemplate() {
    const template = document.querySelector(this._templateSelector).content;
    return template.querySelector(".card").cloneNode(true);
  }

  getCardElement() {
    const cardElement = this._cloneTemplate();
    const title = cardElement.querySelector(".card__title");
    const image = cardElement.querySelector(".card__image");
    title.textContent = this._name;
    image.src = this._link;
    image.alt = this._name;

    const counterSpan = cardElement.querySelector(".card__like-count");
    if (counterSpan) counterSpan.style.display = "none";

    this._handleLikeButton(cardElement);
    this._handleDeleteButton(cardElement);
    this._handleImagePopup(cardElement);
    return cardElement;
  }

  _handleLikeButton(cardElement) {
    const likeBtn = cardElement.querySelector(".card__like-button");
    likeBtn.addEventListener("click", () => {
      const isActive = likeBtn.classList.toggle("card__like-button_is-active");
      likeBtn.textContent = isActive ? "❤️" : "🤍";
    });
  }

  _handleDeleteButton(cardElement) {
    const deleteBtn = cardElement.querySelector(".card__delete-button");
    deleteBtn.addEventListener("click", () => {
      cardElement.remove();
    });
  }

  _handleImagePopup(cardElement) {
    const image = cardElement.querySelector(".card__image");
    image.addEventListener("click", () => {
      const popup = document.querySelector("#image-popup");
      const popupImg = popup.querySelector(".popup__image");
      const popupCaption = popup.querySelector(".popup__caption");
      popupImg.src = this._link;
      popupImg.alt = this._name;
      popupCaption.textContent = this._name;
      openModal(popup);
    });
  }
}

// ------------------ CARDS COM CONTADOR ACUMULATIVO ------------------
class CardWithLikeCount extends Card {
  constructor(name, link, templateSelector, initialLikes = 0) {
    super(name, link, templateSelector);
    this._likesCount = initialLikes;
  }

  getCardElement() {
    const cardElement = super.getCardElement();
    const counterSpan = cardElement.querySelector(".card__like-count");
    if (counterSpan) {
      counterSpan.style.display = "inline-block";
      counterSpan.textContent = this._likesCount;
    }
    const likeBtn = cardElement.querySelector(".card__like-button");
    likeBtn.textContent = "❤️";
    likeBtn.classList.remove("card__like-button_is-active");
    return cardElement;
  }

  _handleLikeButton(cardElement) {
    const likeBtn = cardElement.querySelector(".card__like-button");
    const counterSpan = cardElement.querySelector(".card__like-count");
    likeBtn.addEventListener("click", () => {
      this._likesCount++;
      counterSpan.textContent = this._likesCount;
      likeBtn.style.transform = "scale(1.2)";
      setTimeout(() => (likeBtn.style.transform = ""), 150);
    });
  }
}

// ------------------ CARDS COM CONFIRMAÇÃO MODAL ------------------
class CardWithConfirmDelete extends Card {
  getCardElement() {
    const cardElement = super.getCardElement();
    const counterSpan = cardElement.querySelector(".card__like-count");
    if (counterSpan) counterSpan.style.display = "none";
    return cardElement;
  }

  async _handleDeleteButton(cardElement) {
    const deleteBtn = cardElement.querySelector(".card__delete-button");
    deleteBtn.addEventListener("click", async () => {
      const confirmed = await showConfirm(`Excluir "${this._name}"?`);
      if (confirmed) cardElement.remove();
    });
  }
}

// ------------------ CARDS COM POPUP CUSTOMIZADO (📍) ------------------
class CardWithCustomPopup extends Card {
  constructor(name, link, templateSelector, popupId = "#image-popup") {
    super(name, link, templateSelector);
    this._popupId = popupId;
  }

  getCardElement() {
    const cardElement = super.getCardElement();
    const counterSpan = cardElement.querySelector(".card__like-count");
    if (counterSpan) counterSpan.style.display = "none";
    return cardElement;
  }

  _handleImagePopup(cardElement) {
    const image = cardElement.querySelector(".card__image");
    image.addEventListener("click", () => {
      const popup = document.querySelector(this._popupId);
      const popupImg = popup.querySelector(".popup__image");
      const popupCaption = popup.querySelector(".popup__caption");
      popupImg.src = this._link;
      popupImg.alt = this._name;
      popupCaption.textContent = `📍 ${this._name}`;
      openModal(popup);
    });
  }
}

// ------------------ CARDS ESTENDIDOS (descrição + tags) ------------------
class ExtendedCard extends Card {
  constructor(name, link, templateSelector, description, tags = []) {
    super(name, link, templateSelector);
    this._description = description;
    this._tags = tags;
  }

  getCardElement() {
    const cardElement = super.getCardElement();
    const counterSpan = cardElement.querySelector(".card__like-count");
    if (counterSpan) counterSpan.style.display = "none";

    const descEl = cardElement.querySelector(".card__description");
    if (descEl && this._description) descEl.textContent = this._description;

    const tagsContainer = cardElement.querySelector(".card__tags");
    if (tagsContainer && this._tags.length) {
      tagsContainer.innerHTML = "";
      this._tags.forEach((tag) => {
        const tagSpan = document.createElement("span");
        tagSpan.classList.add("card__tag");
        tagSpan.textContent = tag;
        tagsContainer.appendChild(tagSpan);
      });
    }
    return cardElement;
  }
}

export {
  Card,
  CardWithLikeCount,
  CardWithConfirmDelete,
  CardWithCustomPopup,
  ExtendedCard,
};