<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet xmlns:xsl="http://www.w3.org/1999/XSL/Transform" version="2.0">
  <xsl:output method="html" indent="yes" encoding="UTF-8"/>
  <xsl:template match="/">
    <html>
      <head><title>Sitemap de Tactissimo</title>
        <style>body{font-family:sans-serif;padding:20px}table{border-collapse:collapse;width:100%;max-width:900px}td,th{border:1px solid #ccc;padding:8px 12px;text-align:left}th{background:#f7f5ef}</style>
      </head>
      <body>
        <h1>Sitemap — Tactissimo</h1>
        <table>
          <thead><tr><th>Dirección URL</th><th>Última modificación</th><th>Urgencia</th></tr></thead>
          <tbody>
            <xsl:for-each select="urlset/url">
              <tr>
                <td><a href="{loc}"><xsl:value-of select="loc"/></a></td>
                <td><xsl:value-of select="lastmod"/></td>
                <td><xsl:value-of select="priority"/></td>
              </tr>
            </xsl:for-each>
          </tbody>
        </table>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>