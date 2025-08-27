"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
class Developer {
    constructor(devID, username, yearsExperience, isActive, pictureUrl, email, phone, skills, bio) {
        this.devID = devID;
        this.username = username;
        this.yearsExperience = yearsExperience;
        this.isActive = isActive;
        this.pictureUrl = pictureUrl;
        this.email = email;
        this.phone = phone;
        this.skills = typeof skills === "string" ? skills.split(";").map(s => s.trim()) : skills;
        this.bio = bio;
    }
    renderCard() {
        const card = document.createElement("div");
        card.classList.add("card");
        card.innerHTML = `
      <img src="${this.pictureUrl}" alt="${this.username}" style="width:100%; border-radius:8px; margin-bottom:10px;">
      <h3>${this.username}</h3>
      <p><strong>ID:</strong> ${this.devID}</p>
      <p><strong>Experience:</strong> ${this.yearsExperience} years</p>
      <p><strong>Status:</strong> ${this.isActive ? "💚 Active" : " 🔴 Inactive"}</p>
      <p><strong>Email:</strong> <a href="mailto:${this.email}">${this.email}</a></p>
      <p><strong>Phone:</strong> <a href="tel:${this.phone}">${this.phone}</a></p>
      <p><strong>Bio:</strong> ${this.bio}</p>
      <p><strong>Skills:</strong></p>
      <ul>
        ${this.skills.map(skill => `<li>${skill}</li>`).join("")}
      </ul>
    `;
        return card;
    }
}
function loadDevelopers() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const response = yield fetch("devData.json");
            const data = yield response.json();
            const container = document.getElementById("cardContainer");
            data.forEach((dev) => {
                const developer = new Developer(dev.devID, dev.username, dev.yearsExperience, dev.isActive, dev.pictureUrl, dev.email, dev.phone, dev.skills, dev.bio);
                if (container) {
                    container.appendChild(developer.renderCard());
                }
            });
        }
        catch (error) {
            console.error("Error loading JSON:", error);
        }
    });
}
loadDevelopers();
