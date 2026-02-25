import Map "mo:core/Map";
import MigrationHelpers "migration-helpers";

module {
  public type OldService = {
    id : Text;
    title : Text;
    shortDescription : Text;
    detailedContent : Text;
    displayOrder : Nat;
  };

  public type NewService = {
    id : Text;
    title : Text;
    shortDescription : Text;
    detailedContent : Text;
    displayOrder : Nat;
    iconUrl : ?Text;
  };

  public func migrate(old : OldService) : NewService {
    {
      old with iconUrl = null;
    };
  };

  public func migrateAll(oldMap : Map.Map<Text, OldService>) : Map.Map<Text, NewService> {
    MigrationHelpers.migrateAll(oldMap, migrate);
  };
};
