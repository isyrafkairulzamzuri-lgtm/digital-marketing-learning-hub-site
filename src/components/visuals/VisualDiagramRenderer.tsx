import type { VisualDiagramId } from '../../types/curriculum';
import {
  SocialPlatformMatrix,
  SocialPostMockups,
  SocialOrganicVsPaid,
  SocialCampaignFlow,
  ContentTypesGrid,
  ContentCalendarSample,
  ContentFunnelDiagram,
  ContentSamplePosts,
} from './SocialAndContentVisuals';
import {
  WebsiteTypesComparison,
  WebsiteLandingAnatomy,
  WebsiteConversionFunnel,
  WebsiteMobileComparison,
  VisualColorPsychology,
  VisualTypographyPairing,
  VisualBeforeAfter,
  VisualStoryboard,
} from './WebsiteAndStoryVisuals';
import {
  SeoCrawlingIndexing,
  SeoSerpPreview,
  SeoKeywordResearch,
  SeoArticleOptimization,
  WebDesignGoodVsBad,
  WebDesignColorTypography,
  WebDesignWireframe,
  WebDesignEcommerceAnatomy,
} from './DesignAndSeoVisuals';
import {
  AnalyticsTrafficSources,
  AnalyticsGa4Dashboard,
  AnalyticsFunnelChart,
  AnalyticsChannelRoi,
} from './AnalyticsVisuals';

export function VisualDiagramRenderer({
  id,
  caption,
}: {
  id: VisualDiagramId;
  caption?: string;
}) {
  const renderVisual = () => {
    switch (id) {
      case 'social-platform-matrix':
        return <SocialPlatformMatrix />;
      case 'social-post-mockups':
        return <SocialPostMockups />;
      case 'social-organic-vs-paid':
        return <SocialOrganicVsPaid />;
      case 'social-campaign-flow':
        return <SocialCampaignFlow />;
      case 'content-types-grid':
        return <ContentTypesGrid />;
      case 'content-calendar-sample':
        return <ContentCalendarSample />;
      case 'content-funnel-diagram':
        return <ContentFunnelDiagram />;
      case 'content-sample-posts':
        return <ContentSamplePosts />;
      case 'website-types-comparison':
        return <WebsiteTypesComparison />;
      case 'website-landing-anatomy':
        return <WebsiteLandingAnatomy />;
      case 'website-conversion-funnel':
        return <WebsiteConversionFunnel />;
      case 'website-mobile-comparison':
        return <WebsiteMobileComparison />;
      case 'visual-color-psychology':
        return <VisualColorPsychology />;
      case 'visual-typography-pairing':
        return <VisualTypographyPairing />;
      case 'visual-before-after':
        return <VisualBeforeAfter />;
      case 'visual-storyboard':
        return <VisualStoryboard />;
      case 'seo-crawling-indexing':
        return <SeoCrawlingIndexing />;
      case 'seo-serp-preview':
        return <SeoSerpPreview />;
      case 'seo-keyword-research':
        return <SeoKeywordResearch />;
      case 'seo-article-optimization':
        return <SeoArticleOptimization />;
      case 'analytics-traffic-sources':
        return <AnalyticsTrafficSources />;
      case 'analytics-ga4-dashboard':
        return <AnalyticsGa4Dashboard />;
      case 'analytics-funnel-chart':
        return <AnalyticsFunnelChart />;
      case 'analytics-channel-roi':
        return <AnalyticsChannelRoi />;
      case 'webdesign-good-vs-bad':
        return <WebDesignGoodVsBad />;
      case 'webdesign-wireframe':
        return <WebDesignWireframe />;
      case 'webdesign-color-typography':
        return <WebDesignColorTypography />;
      case 'webdesign-ecommerce-anatomy':
        return <WebDesignEcommerceAnatomy />;
      default:
        return null;
    }
  };

  return (
    <figure className="my-6">
      {renderVisual()}
      {caption && (
        <figcaption className="mt-2.5 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
