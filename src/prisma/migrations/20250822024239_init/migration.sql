-- CreateEnum
CREATE TYPE "public"."SenderRole" AS ENUM ('user', 'assistant');

-- CreateTable
CREATE TABLE "public"."mst_user" (
    "id" TEXT NOT NULL,
    "name" TEXT,
    "email" TEXT,
    "password" TEXT,
    "googleId" TEXT,
    "avatar" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3),
    "deleted_at" TIMESTAMP(3),

    CONSTRAINT "mst_user_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."trn_conversations" (
    "id" SERIAL NOT NULL,
    "userId" TEXT NOT NULL,
    "title" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3),
    "deleted_at" TIMESTAMP(3),

    CONSTRAINT "trn_conversations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."mst_message" (
    "id" SERIAL NOT NULL,
    "conversationId" INTEGER NOT NULL,
    "sender" "public"."SenderRole" NOT NULL,
    "message" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3),
    "deleted_at" TIMESTAMP(3),

    CONSTRAINT "mst_message_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "mst_user_email_key" ON "public"."mst_user"("email");

-- CreateIndex
CREATE UNIQUE INDEX "mst_user_googleId_key" ON "public"."mst_user"("googleId");

-- AddForeignKey
ALTER TABLE "public"."trn_conversations" ADD CONSTRAINT "trn_conversations_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."mst_user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."mst_message" ADD CONSTRAINT "mst_message_conversationId_fkey" FOREIGN KEY ("conversationId") REFERENCES "public"."trn_conversations"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
