import Map "mo:core/Map";
import MigrationHelpers "migration-helpers";

module {
  public type NewAboutSection = {
    id : Text;
    title : Text;
    content : Text;
    displayOrder : Nat;
  };

  public func migrate(content : Text) : NewAboutSection {
    { content; id = "unknown"; title = ""; displayOrder = 0 };
  };

  public func migrateAll(oldMap : Map.Map<Text, Text>) : Map.Map<Text, NewAboutSection> {
    MigrationHelpers.migrateAll(oldMap, migrate);
  };
};
