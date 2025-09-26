<?php declare(strict_types=1);

namespace Sensus\HtmlRaw\Core\Content\Cms\DataResolver\Element;

use Shopware\Core\Content\Cms\Aggregate\CmsSlot\CmsSlotEntity;
use Shopware\Core\Content\Cms\DataResolver\CriteriaCollection;
use Shopware\Core\Content\Cms\DataResolver\Element\AbstractCmsElementResolver;
use Shopware\Core\Content\Cms\DataResolver\Element\ElementDataCollection;
use Shopware\Core\Content\Cms\DataResolver\ResolverContext\EntityResolverContext;
use Shopware\Core\Content\Cms\DataResolver\ResolverContext\ResolverContext;
use Shopware\Core\Content\Cms\SalesChannel\Struct\HtmlStruct;

class HtmlCmsElementResolver extends AbstractCmsElementResolver
{
    public function getType(): string
    {
        return 'sensus-html-raw';
    }

    public function collect(CmsSlotEntity $slot, ResolverContext $resolverContext): ?CriteriaCollection
    {
        return null;
    }

    public function enrich(CmsSlotEntity $slot, ResolverContext $resolverContext, ElementDataCollection $result): void
    {
        $html = new HtmlStruct();
        $slot->setData($html);

        $htmlConfig = $slot->getFieldConfig()->get('html');
        $javaScriptConfig = $slot->getFieldConfig()->get('javaScript');

        if ($htmlConfig === null && $javaScriptConfig === null) {
            return;
        }

        $htmlContent = null;
        $javaScriptContent = null;

        if ($htmlConfig->isMapped() && $resolverContext instanceof EntityResolverContext) {
            $htmlContent = $this->resolveEntityValueToString($resolverContext->getEntity(), $htmlConfig->getStringValue(), $resolverContext);
        }

        if ($htmlConfig->isStatic()) {
            if ($resolverContext instanceof EntityResolverContext) {
                $htmlContent = (string) $this->resolveEntityValues($resolverContext, $htmlConfig->getStringValue());
            } else {
                $htmlContent = $htmlConfig->getStringValue();
            }
        }

        if ($javaScriptConfig->isMapped() && $resolverContext instanceof EntityResolverContext) {
            $javaScriptContent = $this->resolveEntityValueToString($resolverContext->getEntity(), $javaScriptConfig->getStringValue(), $resolverContext);
        }

        if ($javaScriptConfig->isStatic()) {
            if ($resolverContext instanceof EntityResolverContext) {
                $javaScriptContent = (string) $this->resolveEntityValues($resolverContext, $javaScriptConfig->getStringValue());
            } else {
                $javaScriptContent = $javaScriptConfig->getStringValue();
            }
        }

        $javaScriptContent = '<script>' . $javaScriptContent . '</script>';
        $content = $htmlContent . $javaScriptContent;

        if ($content !== null) {
            $html->setContent($content);
        }
    }
}
