public with sharing class NewsAPIIntegration {
  @AuraEnabled(cacheable=false)
  public static NewsResponse retrieveNews(
    String selectedLanguage,
    String selectedSortOption,
    String searchString
  ) {
    String baseEndpoint = 'callout:NewsAPINamedCred/v2/everything';
    String endpoint;
    List<String> params = new List<String>();

    if (selectedLanguage != null && !String.isBlank(selectedLanguage)) {
      params.add('language=' + selectedLanguage);
    }
    if (selectedSortOption != null && String.isBlank(selectedSortOption)) {
      params.add('sortBy=' + selectedSortOption);
    }
    if (searchString != null && !String.isBlank(searchString)) {
      params.add('q=' + System.EncodingUtil.urlEncode(searchString,'UTF-8'));
    }
    endpoint = baseEndpoint + '?' + String.join(params, '&');

    HTTPRequest req = new HttpRequest();
      req.setHeader('X-Api-Key','{!$Credential.NewsAPI.apiKey}');
    req.setEndpoint(endpoint);
    req.setMethod('GET');
    try {
      HTTPResponse resp = new HTTP().send(req);
      if (resp.getStatusCode() == 200) {
        System.debug(resp.getBody());
        return (NewsResponse) System.JSON.deserialize(
          resp.getBody(),
          NewsResponse.class
        );
      }
    } catch (Exception ex) {
      System.debug('Callout exception:' + ex);
    }
    return null;
  }
}