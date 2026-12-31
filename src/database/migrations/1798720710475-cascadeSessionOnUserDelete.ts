import { MigrationInterface, QueryRunner, TableForeignKey } from "typeorm";

const FOREIGN_KEY_NAME = "FLUserRef";

export class cascadeSessionOnUserDelete1798720710475 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await replaceUserForeignKey(queryRunner, "CASCADE");
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await replaceUserForeignKey(queryRunner, "SET NULL");
  }
}

async function replaceUserForeignKey(
  queryRunner: QueryRunner,
  onDelete: "CASCADE" | "SET NULL",
) {
  await queryRunner.dropForeignKey("session", FOREIGN_KEY_NAME);
  await queryRunner.createForeignKey(
    "session",
    new TableForeignKey({
      name: FOREIGN_KEY_NAME,
      columnNames: ["user_reference"],
      referencedTableName: "user",
      referencedColumnNames: ["id"],
      onDelete,
      onUpdate: "SET NULL",
    }),
  );
}
