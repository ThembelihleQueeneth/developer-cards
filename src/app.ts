class Developer {
  devID: string;
  username: string;
  yearsExperience: number;
  isActive: boolean;
  pictureUrl: string;
  email: string;
  phone: string;
  skills: string[];
  bio: string;

  constructor(devID: string, username: string, yearsExperience: number, isActive: boolean, pictureUrl: string, email: string, phone: string, skills: string[] | string, bio: string) {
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


async function loadDevelopers() {
  try {
    const response = await fetch("devData.json");
    const data = await response.json();

    const container = document.getElementById("cardContainer");

    data.forEach((dev: any) => {
      const developer = new Developer(
        dev.devID,
        dev.username,
        dev.yearsExperience,
        dev.isActive,
        dev.pictureUrl,
        dev.email,
        dev.phone,
        dev.skills,
        dev.bio
      );

      if (container) {
        container.appendChild(developer.renderCard());
      }
    });
  } catch (error) {
    console.error("Error loading JSON:", error);
  }
}

loadDevelopers();
