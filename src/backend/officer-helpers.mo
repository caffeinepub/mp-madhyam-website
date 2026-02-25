import Map "mo:core/Map";
import MigrationHelpers "migration-helpers";

module {
  public type OldOfficer = {
    id : Text;
    name : Text;
    designation : Text;
    displayOrder : Nat;
  };

  public type NewOfficer = {
    id : Text;
    name : Text;
    designation : Text;
    displayOrder : Nat;
    photoUrl : ?Text;
  };

  public func migrate(old : OldOfficer) : NewOfficer {
    {
      old with photoUrl = null;
    };
  };

  public func migrateAll(oldMap : Map.Map<Text, OldOfficer>) : Map.Map<Text, NewOfficer> {
    MigrationHelpers.migrateAll(oldMap, migrate);
  };
};
