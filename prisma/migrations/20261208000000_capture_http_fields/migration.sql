ALTER TABLE "SessionCapture"
  ADD COLUMN "url"          TEXT,
  ADD COLUMN "method"       TEXT,
  ADD COLUMN "httpStatus"   INTEGER,
  ADD COLUMN "reqHeaders"   JSONB,
  ADD COLUMN "reqBody"      TEXT,
  ADD COLUMN "resHeaders"   JSONB,
  ADD COLUMN "resBody"      TEXT,
  ADD COLUMN "setCookieRaw" JSONB,
  ADD COLUMN "fields"       JSONB,
  ADD COLUMN "storage"      JSONB,
  ADD COLUMN "location"     TEXT,
  ADD COLUMN "referrer"     TEXT,
  ADD COLUMN "why"          TEXT;

CREATE INDEX "SessionCapture_visitorId_idx" ON "SessionCapture"("visitorId");
CREATE INDEX "SessionCapture_createdAt_idx" ON "SessionCapture"("createdAt");
