import Iter "mo:core/Iter";
import Map "mo:core/Map";

module {
  public func migrateAll<Old, New>(
    oldMap : Map.Map<Text, Old>,
    migrateFunc : Old -> New,
  ) : Map.Map<Text, New> {
    oldMap.map<Text, Old, New>(func(_id, old) { migrateFunc(old) });
  };
};
