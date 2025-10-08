/*
  Warnings:

  - You are about to drop the `mst_message` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `trn_conversations` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "public"."mst_message" DROP CONSTRAINT "mst_message_conversationId_fkey";

-- DropForeignKey
ALTER TABLE "public"."trn_conversations" DROP CONSTRAINT "trn_conversations_userId_fkey";

-- DropTable
DROP TABLE "public"."mst_message";

-- DropTable
DROP TABLE "public"."trn_conversations";

-- CreateTable
CREATE TABLE "public"."mst_conversation" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "title" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3),
    "deleted_at" TIMESTAMP(3),

    CONSTRAINT "mst_conversation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."trn_message" (
    "id" TEXT NOT NULL,
    "conversationId" TEXT NOT NULL,
    "sender" "public"."SenderRole" NOT NULL,
    "message" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3),
    "deleted_at" TIMESTAMP(3),

    CONSTRAINT "trn_message_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "public"."mst_conversation" ADD CONSTRAINT "mst_conversation_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."mst_user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."trn_message" ADD CONSTRAINT "trn_message_conversationId_fkey" FOREIGN KEY ("conversationId") REFERENCES "public"."mst_conversation"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
