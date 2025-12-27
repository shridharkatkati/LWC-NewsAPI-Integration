import { LightningElement, api } from "lwc";

export default class NewsModal extends LightningElement {
  @api article;
  closeModalFlag = false;
  getArticle() {
    return this.article;
  }
  closeModal() {
    const event = new CustomEvent("closemodal", {
      detail: { closeModal: true }
    });
    this.dispatchEvent(event);
  }
  redirectToArticle() {
    if (this.article.url) {
      window.open(this.article.url);
    }
  }
}
