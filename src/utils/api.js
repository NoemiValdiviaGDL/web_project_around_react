export default class Api {
  constructor(options) {
    this.baseUrl = options.baseUrl;
    this.headers = options.headers;
  }

  getUser() {
    return fetch(`${this.baseUrl}users/me`, {
      method: "GET",
      headers: this.headers,
    })
      .then(function (response) {
        return response.json();
      })
      .then(function (userData) {
        return userData;
      })
      .catch(function (err) {
        console.log(err);
      });
  }
  getInitialCards() {
    return fetch(`${this.baseUrl}cards`, {
      method: "GET",
      headers: this.headers,
    })
      .then(function (response) {
        return response.json();
      })
      .then(function (initialCard) {
        console.log(initialCard);
        return initialCard;
      })
      .catch(function (err) {
        console.log(err);
      });
  }
  editProfile(data) {
    return fetch(`${this.baseUrl}users/me`, {
      method: "PATCH",
      headers: this.headers,
      body: JSON.stringify({
        name: data.name,
        about: data.about,
      }),
    })
      .then(function (response) {
        return response.json();
      })
      .then(function (userData) {
        console.log(userData);
        return userData;
      })
      .catch(function (err) {
        console.log(err);
      });
  }
  setUserInfo(data) {
    return this.editProfile(data);
  }
  editAvatar(data) {
    return fetch(`${this.baseUrl}users/me/avatar`, {
      method: "PATCH",
      headers: this.headers,
      body: JSON.stringify({
        avatar: data.link,
      }),
    })
      .then(function (response) {
        return response.json();
      })
      .then(function (cardData) {
        console.log(cardData);
        return cardData;
      })
      .catch(function (err) {
        console.log(err);
      });
  }
  setUserAvatar(data) {
    return this.editAvatar(data);
  }

  addCard({ title, link }) {
    return fetch(`${this.baseUrl}cards`, {
      method: "POST",
      headers: this.headers,
      body: JSON.stringify({
        name: title,
        link: link,
      }),
    })
      .then(function (response) {
        return response.json();
      })
      .then(function (cardData) {
        console.log(cardData);
        return cardData;
      })
      .catch(function (err) {
        console.log(err);
      });
  }
  likeCard(cardId) {
    return fetch(`${this.baseUrl}cards/${cardId}/likes`, {
      method: "PUT",
      headers: this.headers,
    })
      .then(function (response) {
        return response.json();
      })
      .then(function (cardData) {
        console.log(cardData);
        return cardData;
      })
      .catch(function (err) {
        console.log(err);
      });
  }
  unlikeCard(cardId) {
    return fetch(`${this.baseUrl}cards/${cardId}/likes`, {
      method: "DELETE",
      headers: this.headers,
    })
      .then(function (response) {
        return response.json();
      })
      .then(function (cardData) {
        console.log(cardData);
        return cardData;
      })
      .catch(function (err) {
        console.log(err);
      });
  }
  changeLikeCardStatus(cardId, isLiked) {
    if (isLiked) {
      return this.likeCard(cardId);
    } else {
      return this.unlikeCard(cardId);
    }
  }

  deleteCard(cardId) {
    return fetch(`${this.baseUrl}cards/${cardId}`, {
      method: "DELETE",
      headers: this.headers,
    })
      .then(function (response) {
        return response.json();
      })
      .then(function (cardData) {
        console.log(cardData);
        return cardData;
      })
      .catch(function (err) {
        console.log(err);
      });
  }
}

export const api = new Api({
  baseUrl: "https://around-api.es.tripleten-services.com/v1/",
  headers: {
    authorization: "7e836308-886f-4eec-a671-ba354fd42bb6",
    "Content-Type": "application/json",
  },
});
