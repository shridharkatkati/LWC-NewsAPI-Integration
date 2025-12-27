import { LightningElement } from "lwc";
import retrieveNews from "@salesforce/apex/NewsAPIIntegration.retrieveNews";

export default class NewPage extends LightningElement {
  articles;
  selectedArticle;
  displayModal = false;

  // ---------------------Combobox Options----------------------------
  sortOptions = [
    { label: "Relevant", value: "relevancy" },
    { label: "Popular", value: "popularity" },
    { label: "Latest", value: "publishedAt" }
  ];
  languageOptions = [
    { label: "German", value: "de" },
    { label: "English", value: "en" },
    { label: "Spanish", value: "es" },
    { label: "French", value: "fr" },
    { label: "Italian", value: "it" },
    { label: "Dutch", value: "nl" },
    { label: "Norwegian", value: "no" },
    { label: "Portuguese", value: "pt" },
    { label: "Russian", value: "ru" },
    { label: "Swedish", value: "sv" },
    { label: "Chinese", value: "zh" }
  ];

  // ---------------------Defaults----------------------------
  // defaultLanguage = "en";
  // defaultSortOption = "relevancy";

  // ---------------------Selected options----------------------------
  selectedLanguage = "en";
  selectedSortOption = "relevancy";
  searchString;

  // ---------------------Methods----------------------------
  async fetchNews() {
    this.articles = [];
    let newsObject = await retrieveNews({
      selectedLanguage: this.selectedLanguage,
      selectedSortOption: this.selectedSortOption,
      searchString: this.searchString
    });
    this.articles = newsObject.articles;
    // console.log("this.articles", newsObject);
  }
  searchChange(event) {
    this.searchString = event.target.value;
  }
  getArticles() {
    return this.articles;
  }
  getSelectedArticles() {
    console.log("selected article is here: ", this.selectedArticle);
    return this.selectedArticle;
  }
  openModal(event) {
    let selectedindex = event.currentTarget.dataset.index;
    //this.selectedArticle = [];
    this.selectedArticle = this.articles[selectedindex];
    this.displayModal = true;
    console.log("selected index: " + event.currentTarget.dataset.index);
  }

  closeModal(event) {
    let { closeModal: close } = event.detail;
    if (close) {
      this.displayModal = false;
      this.selectedArticle = {};
    }
  }

  handleOptionsChange(event) {
    let { name, value } = event.target;
    if (name === "language") {
      this.selectedLanguage = value;
    } else if (name === "sortBy") {
      this.selectedSortOption = value;
    }
  }
}
