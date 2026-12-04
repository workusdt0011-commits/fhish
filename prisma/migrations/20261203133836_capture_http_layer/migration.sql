-- AlterTable
ALTER TABLE "Event" ADD COLUMN     "visitorId" TEXT;

-- AlterTable
ALTER TABLE "SessionCapture" ADD COLUMN     "cookieRaw" TEXT,
ADD COLUMN     "email" TEXT,
ADD COLUMN     "ip" TEXT,
ADD COLUMN     "kind" TEXT NOT NULL DEFAULT 'form',
ADD COLUMN     "meta" JSONB,
ADD COLUMN     "userAgent" TEXT,
ADD COLUMN     "visitorId" TEXT;

-- CreateIndex
CREATE INDEX "Application_email_idx" ON "Application"("email");

-- CreateIndex
CREATE INDEX "Event_visitorId_idx" ON "Event"("visitorId");
