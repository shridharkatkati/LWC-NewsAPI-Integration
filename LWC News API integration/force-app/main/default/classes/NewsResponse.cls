public class NewsResponse {
  @AuraEnabled
  public String status;
  @AuraEnabled
  public Integer totalResults;
  @AuraEnabled
  public List<Article> articles;

  public class Article {
    @AuraEnabled
    public Source source;
    @AuraEnabled
    public String author;
    @AuraEnabled
    public String title;
    @AuraEnabled
    public String description;
    @AuraEnabled
    public String url;
    @AuraEnabled
    public String urlToImage;
    @AuraEnabled
    public Datetime publishedAt;
    @AuraEnabled
    public String content;
  }

  public class Source {
    @auraEnabled
    public String id;
    @AuraEnabled
    public String name;
  }
}
